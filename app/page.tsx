import Navbar from "../components/Navbar";
import About from "../components/About";
import Contact from "../components/Contact";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Projects from "../components/Projects";
import Services from "../components/Services";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Hero/>
    <About/>
    <Services/>
    <Projects/>
    <Journey/>
    <Contact/>
    <Footer/>
     
    </>
  );
}
