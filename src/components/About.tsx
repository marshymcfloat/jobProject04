import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import aboutCraft from "@/assets/about-craft.jpg";
import aboutStructure from "@/assets/about-structure.jpg";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      const beats = gsap.utils.toArray<HTMLElement>(".about-beat");

      // Pin the section and scrub through beats
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${beats.length * 100}%`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      beats.forEach((beat, i) => {
        if (i === 0) return; // First beat visible by default

        const content = beat.querySelectorAll(".beat-content");
        const img = beat.querySelector(".beat-image");

        tl.fromTo(
          beat,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
        );

        if (content.length) {
          tl.from(content, {
            y: 40,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power3.out",
          }, "<0.3");
        }

        if (img) {
          tl.fromTo(
            img,
            { clipPath: "inset(100% 0 0 0)" },
            { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "expo.out" },
            "<0.2"
          );
        }

        // Hold
        tl.to({}, { duration: 0.5 });

        // Fade out before next (except last)
        if (i < beats.length - 1) {
          tl.to(beat, { opacity: 0, y: -30, duration: 0.5, ease: "power3.in" });
        }
      });

      // Word scrub for values beat
      const valueWords = gsap.utils.toArray<HTMLElement>(".value-word");
      if (valueWords.length > 0) {
        valueWords.forEach((word) => {
          gsap.set(word, { opacity: 0.15 });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="om-oss"
      className="section-dark grain-overlay relative min-h-screen"
    >
      <div ref={pinRef} className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full py-24">
          {/* Beat 1 - Tømrerfaget */}
          <div className="about-beat absolute inset-0 flex items-center px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto w-full grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-6">
                <span className="utility-text text-timber block mb-4 beat-content">
                  Håndverket
                </span>
                <h2
                  className="display-heading text-offwhite mb-6 beat-content"
                  style={{ fontSize: "clamp(2rem, 6vw, 5rem)" }}
                >
                  Tømrerfaget har dype røtter
                </h2>
                <p className="text-offwhite/60 text-lg leading-relaxed max-w-md beat-content">
                  Å bygge i tre er et av verdens eldste håndverk. Materialet lever,
                  arbeider og holder — når det behandles med kunnskap og respekt.
                </p>
              </div>
              <div className="md:col-span-5 md:col-start-8">
                <div className="beat-image overflow-hidden" style={{ clipPath: "inset(0% 0 0 0)" }}>
                  <img
                    src={aboutCraft}
                    alt="Tømrerarbeid"
                    className="w-full aspect-[4/5] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Beat 2 - Slik jobber vi */}
          <div className="about-beat absolute inset-0 flex items-center px-6 md:px-10 opacity-0">
            <div className="max-w-[1400px] mx-auto w-full grid md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5">
                <div className="beat-image overflow-hidden">
                  <img
                    src={aboutStructure}
                    alt="Byggeprosjekt"
                    className="w-full aspect-[4/5] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <span className="utility-text text-timber block mb-4 beat-content">
                  Slik jobber vi
                </span>
                <h2
                  className="display-heading text-offwhite mb-6 beat-content"
                  style={{ fontSize: "clamp(1.8rem, 5vw, 4rem)" }}
                >
                  Nybygg. Rehabilitering. Vedlikehold.
                </h2>
                <p className="text-offwhite/60 text-lg leading-relaxed max-w-md beat-content">
                  Vi utfører praktisk byggearbeid på boliger og næringsbygg.
                  Fra råbygg til ferdigstillelse, fra rehabilitering av eldre
                  trekonstruksjoner til løpende vedlikehold.
                </p>
              </div>
            </div>
          </div>

          {/* Beat 3 - Det vi tror på (Values) */}
          <div className="about-beat absolute inset-0 flex items-center justify-center px-6 md:px-10 opacity-0">
            <div className="max-w-4xl mx-auto text-center">
              <span className="utility-text text-timber block mb-8 beat-content">
                Det vi tror på
              </span>
              <div
                className="display-heading text-offwhite leading-tight beat-content"
                style={{ fontSize: "clamp(1.8rem, 5vw, 4.5rem)" }}
              >
                <span className="value-word inline-block mx-1">Klar</span>{" "}
                <span className="value-word inline-block mx-1">kommunikasjon.</span>
                <br />
                <span className="value-word inline-block mx-1">Solid</span>{" "}
                <span className="value-word inline-block mx-1">håndverk.</span>
                <br />
                <span className="value-word inline-block mx-1">Rette</span>{" "}
                <span className="value-word inline-block mx-1">løsninger.</span>
              </div>
            </div>
          </div>

          {/* Beat 4 - Geographic anchor */}
          <div className="about-beat absolute inset-0 flex items-center justify-center px-6 md:px-10 opacity-0">
            <div className="max-w-3xl mx-auto text-center">
              <h2
                className="display-heading text-offwhite mb-6 beat-content"
                style={{ fontSize: "clamp(2rem, 7vw, 6rem)" }}
              >
                Mjøndalen.
                <br />
                Drammen.
                <br />
                <span className="text-warm-gray">Buskerud.</span>
              </h2>
              <p className="text-offwhite/50 text-lg beat-content">
                Etablert 2022.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
