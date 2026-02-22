import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import ServicesOverview from "../components/home/ServicesOverview";
import Pricing from "../components/home/Pricing";
import Process from "../components/home/Process";
import PortfolioPreview from "../components/home/PortfolioPreview";
import Team from "../components/home/Team";
import Testimonials from "../components/home/Testimonials";
import Blog from "../components/home/Blog";
import ContactForm from "../components/home/ContactForm";
import CTA from "../components/home/CTA";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    console.log("Digital Dominance Agency v1.0 - Loaded");
  }, []);

  return (
    <div className="grain-overlay">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <ServicesOverview />
        <Pricing />
        <Process />
        {/* <PortfolioPreview /> */}
        <Team />
        <Testimonials />
        <Blog />
        <ContactForm />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
