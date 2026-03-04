import Background from "./layout/Background";
import Navbar from "./components/Navbar";
import SpiderScrollTop from "./components/SpiderScrollTop";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Works from "./sections/Works";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <Background>
      <Navbar />
      <Hero />
      <About />
      <Works />
      <Contact />
      <SpiderScrollTop />
    </Background>
  );
}

// ======================================================
// CONTACT (MODERN SPLIT LAYOUT + HOVER EFFECTS)
// ======================================================

