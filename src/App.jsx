import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Experience from "./components/Experience";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Marquee from "./components/Marquee";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />
        <Marquee />
        <Education />
        <Experience />
        <Testimonials />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}