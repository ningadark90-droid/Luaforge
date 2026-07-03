"""LuaForge waitlist — signup persistence + Resend email notifications.

Every signup is stored in MongoDB unconditionally. Email delivery is a
best-effort side-effect: if the Resend API key is missing or the call fails,
we still confirm success to the frontend so no lead is ever lost.
"""

from __future__ import annotations

import asyncio
import logging
import os
import uuid
from datetime import datetime, timezone
from typing import Optional

import resend
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, ConfigDict, EmailStr, Field

logger = logging.getLogger(__name__)

# Configure Resend at import time; the API key can be blank until the user
# supplies one in backend/.env — send calls will simply no-op with a warning.
resend.api_key = os.environ.get("RESEND_API_KEY", "")

SENDER_EMAIL = os.environ.get("SENDER_EMAIL", "onboarding@resend.dev")
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "")


# ---------- Models ----------

class WaitlistSignup(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    source: str = "roadmap-site"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    welcome_email_sent: bool = False
    notify_email_sent: bool = False


class WaitlistCreate(BaseModel):
    email: EmailStr
    source: Optional[str] = "roadmap-site"


class WaitlistResponse(BaseModel):
    ok: bool
    id: str
    email: EmailStr
    already_registered: bool = False
    email_dispatched: bool = False


# ---------- Email templates ----------

def _welcome_html(email: str) -> str:
    return f"""\
<!doctype html>
<html>
  <body style="margin:0;padding:0;background:#0a0a0b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#ffffff;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0b;padding:48px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#121214;border:1px solid rgba(255,255,255,0.1);">
            <tr>
              <td style="padding:40px 40px 24px 40px;">
                <div style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.25em;text-transform:uppercase;color:#007AFF;">// LuaForge</div>
                <h1 style="margin:16px 0 0 0;font-size:32px;line-height:1.05;letter-spacing:-0.02em;color:#ffffff;">You're on the list.</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px 24px 40px;color:#a1a1aa;font-size:15px;line-height:1.6;">
                Hey — thanks for signing up for the LuaForge waitlist.<br /><br />
                LuaForge is a no-code, Roblox-Studio-inspired game engine that publishes games straight to Steam. We're in <strong style="color:#fff;">private testing</strong> right now, with public testing opening in early 2027.<br /><br />
                We'll invite creators from the waitlist into every new testing wave — first come, first shipped.
              </td>
            </tr>
            <tr>
              <td style="padding:0 40px 32px 40px;">
                <a href="https://discord.gg/xJPahTQ4c" style="display:inline-block;background:#5865F2;color:#ffffff;padding:12px 20px;text-decoration:none;font-family:'Courier New',monospace;font-size:12px;letter-spacing:0.15em;text-transform:uppercase;">Join the Discord</a>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 40px;border-top:1px solid rgba(255,255,255,0.1);color:#71717a;font-size:11px;font-family:'Courier New',monospace;letter-spacing:0.15em;text-transform:uppercase;">
                LuaForge · Build 0.6.3 · Private Testing<br />
                You received this because you signed up at luaforge with {email}.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
"""


def _notify_html(email: str, signup_id: str, ts: datetime) -> str:
    return f"""\
<!doctype html>
<html>
  <body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#f5f5f7;padding:24px;">
    <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border:1px solid #e5e5e7;margin:0 auto;">
      <tr><td style="padding:24px 28px;">
        <div style="font-family:'Courier New',monospace;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#007AFF;">// LuaForge · New Waitlist Signup</div>
        <h2 style="margin:12px 0 0 0;font-size:22px;color:#0a0a0b;">{email}</h2>
        <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;font-size:13px;color:#3f3f46;">
          <tr><td style="padding:4px 12px 4px 0;color:#71717a;">Signup ID</td><td style="font-family:'Courier New',monospace;">{signup_id}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#71717a;">Timestamp</td><td style="font-family:'Courier New',monospace;">{ts.isoformat()}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#71717a;">Source</td><td style="font-family:'Courier New',monospace;">roadmap-site</td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>
"""


# ---------- Email send helper ----------

async def _send_email(to: str, subject: str, html: str) -> bool:
    """Send a single email via Resend. Returns True on success, False otherwise."""
    if not resend.api_key:
        logger.warning("RESEND_API_KEY not configured — skipping email to %s", to)
        return False
    if not to:
        logger.warning("Empty recipient — skipping email")
        return False
    try:
        result = await asyncio.to_thread(
            resend.Emails.send,
            {"from": SENDER_EMAIL, "to": [to], "subject": subject, "html": html},
        )
        logger.info("Resend email sent to %s (id=%s)", to, result.get("id"))
        return True
    except Exception as exc:  # noqa: BLE001 — best-effort
        logger.error("Resend send failed for %s: %s", to, exc)
        return False


# ---------- Routes ----------

router = APIRouter(prefix="/waitlist", tags=["waitlist"])


def register_routes(api_router: APIRouter, db) -> None:
    """Attach the waitlist router. Called from server.py so we share the db handle."""

    @router.post("", response_model=WaitlistResponse)
    async def create_signup(payload: WaitlistCreate) -> WaitlistResponse:
        email = payload.email.lower().strip()

        existing = await db.waitlist.find_one({"email": email}, {"_id": 0})
        if existing:
            return WaitlistResponse(
                ok=True,
                id=existing["id"],
                email=email,
                already_registered=True,
                email_dispatched=False,
            )

        signup = WaitlistSignup(email=email, source=payload.source or "roadmap-site")
        doc = signup.model_dump()
        doc["created_at"] = doc["created_at"].isoformat()
        await db.waitlist.insert_one(doc)

        # Fire welcome + notify emails in parallel — non-blocking wrt the DB write.
        welcome_ok, notify_ok = await asyncio.gather(
            _send_email(
                email,
                "You're on the LuaForge waitlist",
                _welcome_html(email),
            ),
            _send_email(
                NOTIFY_EMAIL,
                f"[LuaForge] New waitlist signup: {email}",
                _notify_html(email, signup.id, signup.created_at),
            ),
        )

        if welcome_ok or notify_ok:
            await db.waitlist.update_one(
                {"id": signup.id},
                {
                    "$set": {
                        "welcome_email_sent": welcome_ok,
                        "notify_email_sent": notify_ok,
                    }
                },
            )

        return WaitlistResponse(
            ok=True,
            id=signup.id,
            email=email,
            already_registered=False,
            email_dispatched=welcome_ok or notify_ok,
        )

    @router.get("/count")
    async def signup_count() -> dict:
        n = await db.waitlist.count_documents({})
        return {"count": n}

    api_router.include_router(router)
