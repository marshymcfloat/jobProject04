import { useState, useCallback } from "react";
import Loader from "@/components/Loader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import ServiceArea from "@/components/ServiceArea";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <CustomCursor />
      {!loaded && <Loader onComplete={handleLoaderComplete} />}
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <About />
        <ServiceArea />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Index;
