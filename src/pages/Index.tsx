import { useState, useCallback } from "react";
import Loader from "@/components/Loader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import ServiceArea from "@/components/ServiceArea";
import Contact from "@/components/Contact";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import { useLenis } from "@/hooks/useLenis";
import { usePageSEO } from "@/hooks/usePageSEO";

const Index = () => {
  const [loaded, setLoaded] = useState(false);

  useLenis();
  usePageSEO("seo.indexTitle", "seo.indexDesc");

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <CustomCursor />
      {!loaded && <Loader onComplete={handleLoaderComplete} />}
      <Header />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Gallery />
        <ServiceArea />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
