import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Pillars from "@/components/Pillars";
import Vision from "@/components/Vision";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";

const Home = () => {
  return (
    <div data-testid="roadmap-page" className="grain relative">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Timeline />
        <Pillars />
        <Vision />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
