import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import logo from "@/assets/logo.png";

const Header = () => {
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 2.8 }
      );
    }
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { label: "Tjenester", id: "tjenester" },
    { label: "Om oss", id: "om-oss" },
    { label: "Kontakt", id: "kontakt" },
  ];

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-offwhite/95 backdrop-blur-sm shadow-sm py-3"
            : "bg-transparent py-5"
        }`}
        style={{ opacity: 0 }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="relative z-10">
            <img src={logo} alt="Tømrer Fjellheim" className="h-8 md:h-10" />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="utility-text text-foreground hover:text-timber transition-colors duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Phone + CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+4792042691"
              className="utility-text text-foreground hover:text-timber transition-colors duration-300"
            >
              920 42 691
            </a>
            <button
              onClick={() => scrollTo("kontakt")}
              className="btn-primary"
            >
              <span>Få tilbud</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden relative z-10 w-8 h-8 flex flex-col justify-center gap-1.5"
            aria-label="Meny"
          >
            <span
              className={`block h-[2px] w-full bg-foreground transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[4px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-full bg-foreground transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-[4px]" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 section-dark flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className="display-heading text-offwhite text-4xl hover:text-timber transition-colors duration-300"
          >
            {item.label}
          </button>
        ))}
        <a
          href="tel:+4792042691"
          className="mt-8 text-timber text-xl font-medium"
        >
          +47 920 42 691
        </a>
        <button
          onClick={() => scrollTo("kontakt")}
          className="btn-primary mt-4"
        >
          <span>Få tilbud</span>
        </button>
      </div>
    </>
  );
};

export default Header;
