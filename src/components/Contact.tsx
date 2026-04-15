import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      // Phone number extreme scale reveal
      gsap.from(phoneRef.current, {
        scale: 3,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        },
      });

      // Form slide in
      gsap.from(formRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 85%",
        },
      });

      // Details
      gsap.from("[data-contact-detail]", {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "[data-contact-detail]",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder - no backend
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="kontakt"
      className="section-dark grain-overlay py-24 md:py-40"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <span className="utility-text text-timber block mb-8">
          Åpen dør
        </span>

        {/* Phone at extreme scale */}
        <div ref={phoneRef} className="mb-16 md:mb-24">
          <a
            href="tel:+4792042691"
            className="display-heading text-offwhite hover:text-timber transition-colors duration-500 block"
            style={{ fontSize: "clamp(2rem, 10vw, 8rem)" }}
          >
            920 42 691
          </a>
          <p className="text-offwhite/50 text-lg mt-4">
            Ring oss for en uforpliktende prat om prosjektet ditt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Form */}
          <div>
            <h3 className="text-offwhite text-xl font-semibold mb-8">
              Beskriv jobben kort
            </h3>
            {submitted ? (
              <div className="py-12 text-center">
                <p className="text-timber text-xl font-semibold mb-2">Takk for henvendelsen</p>
                <p className="text-offwhite/50">Vi tar kontakt så snart vi kan.</p>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="utility-text text-offwhite/40 block mb-2">Navn</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-transparent border-b border-offwhite/20 text-offwhite py-3 focus:border-timber outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="utility-text text-offwhite/40 block mb-2">Telefon</label>
                  <input
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full bg-transparent border-b border-offwhite/20 text-offwhite py-3 focus:border-timber outline-none transition-colors duration-300"
                  />
                </div>
                <div>
                  <label className="utility-text text-offwhite/40 block mb-2">Beskrivelse</label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-transparent border-b border-offwhite/20 text-offwhite py-3 focus:border-timber outline-none transition-colors duration-300 resize-none"
                  />
                </div>
                <button type="submit" className="btn-primary mt-4">
                  <span>Send forespørsel</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact details */}
          <div className="space-y-8 md:pt-12">
            <div data-contact-detail>
              <span className="utility-text text-offwhite/40 block mb-2">Adresse</span>
              <p className="text-offwhite text-lg">
                Papyrusveien 26
                <br />
                3050 Mjøndalen
              </p>
            </div>
            <div data-contact-detail>
              <span className="utility-text text-offwhite/40 block mb-2">Telefon</span>
              <a href="tel:+4792042691" className="text-offwhite text-lg hover:text-timber transition-colors duration-300">
                +47 920 42 691
              </a>
            </div>
            <div data-contact-detail>
              <span className="utility-text text-offwhite/40 block mb-2">Organisasjonsnummer</span>
              <p className="text-offwhite/60 text-lg">929 468 090</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
