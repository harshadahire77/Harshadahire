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
import HAExtras from "./components/HAExtras";
import HAAnalytics from "./components/HAAnalytics";
import "./Mobile.css";

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "");
  if (pathname === "/admin/analytics") return <HAAnalytics />;
  if (pathname === "/certifications") return <><Certifications /><HAExtras /></>;
  if (pathname === "/lab") {
    return <><LabShell /><HAExtras /></>;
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
      <HAExtras />
    </>
  );
}
