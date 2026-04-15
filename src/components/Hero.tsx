import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroImg from "@/assets/hero-timber.jpg";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.6 });

      // Image clip-path reveal
      tl.fromTo(
        imgRef.current,
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "expo.out" }
      );

      // Headline lines reveal
      const lines = headlineRef.current?.querySelectorAll(".hero-line");
      if (lines) {
        tl.from(
          lines,
          {
            y: 120,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
          },
          "-=0.8"
        );
      }

      // Sub text
      tl.from(
        subRef.current,
        { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );

      // CTA
      tl.from(
        ctaRef.current,
        { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" },
        "-=0.2"
      );

      // Parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          if (imgRef.current) {
            gsap.set(imgRef.current, { y: self.progress * 120 });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-end section-light grain-overlay overflow-hidden"
    >
      {/* Background image */}
      <div
        ref={imgRef}
        className="absolute inset-0 z-0"
        style={{ clipPath: "inset(100% 0 0 0)" }}
      >
        <img
          src={heroImg}
          alt="Tømmerkonstruksjon"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-offwhite via-offwhite/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 pb-16 md:pb-24 pt-32">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8 lg:col-span-7">
            <h1 ref={headlineRef} className="display-heading text-charcoal mb-6">
              <span className="hero-line block" style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
                Vi bygger
              </span>
              <span className="hero-line block" style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
                i tre
              </span>
            </h1>

            <div ref={subRef}>
              <p className="text-warm-gray text-lg md:text-xl max-w-lg leading-relaxed mb-2">
                Tømrerarbeid for boliger og næringsbygg.
              </p>
              <p className="text-warm-gray text-base">
                Basert i Mjøndalen. Nybygg, rehabilitering og vedlikehold.
              </p>
            </div>

            <div ref={ctaRef} className="flex flex-wrap gap-4 mt-8">
              <button onClick={scrollToContact} className="btn-primary">
                <span>Få et uforpliktende tilbud</span>
              </button>
              <a href="tel:+4792042691" className="btn-outline">
                Ring oss — 920 42 691
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
