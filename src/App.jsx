import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Marquee from "./components/Marquee";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsApp from "./components/WhatsApp";
import LabShell from "./components/LabShell";
import Certifications from "./components/Certifications";
import "./Mobile.css";

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "");
  if (pathname === "/certifications") return <Certifications />;
  if (pathname === "/lab") {
    return <LabShell />;
  }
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
      <WhatsApp />
    </>
  );
}
