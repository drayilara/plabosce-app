"use client";
import Contact from "./Contact";
import CTA from "./CTA";
import Features from "./Features";
import Footer from "./Footer";
import Hero from "./Hero";
import Pricing from "./Pricing";

const LandingPage = () => {
  return (
    <main>
      <Hero />
      <Features />
      <Pricing />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
};

export default LandingPage;
