import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const serviceData = [
  {
    num: "01",
    title: "Tømrerarbeid",
    subs: [
      "Konstruksjonsarbeid i tre",
      "Innvendig og utvendig snekkerarbeid",
      "Tilpasninger og reparasjoner",
    ],
  },
  {
    num: "02",
    title: "Nybygg",
    subs: [
      "Råbygg",
      "Bindingsverk",
      "Grunnleggende utvendig ferdigstillelse",
    ],
  },
  {
    num: "03",
    title: "Rehabilitering",
    subtitle: "og restaurering",
    subs: [
      "Rehabilitering av slitte bygningsdeler",
      "Restaurering av eldre trekonstruksjoner",
      "Utskifting av skadde materialer",
    ],
  },
  {
    num: "04",
    title: "Dører og vinduer",
    subs: [
      "Montering av dører",
      "Utskifting av vinduer",
      "Tilpasninger og avsluttende arbeid",
    ],
  },
  {
    num: "05",
    title: "Isolasjon og kledning",
    subs: [
      "Vegg-isolasjon",
      "Utvendig kledning",
      "Oppgradering av eldre veggstrukturer",
    ],
  },
  {
    num: "06",
    title: "Vedlikehold",
    subs: [
      "Mindre reparasjoner",
      "Utskifting av slitte materialer",
      "Generelt vedlikehold av trekonstruksjoner",
    ],
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const ctx = gsap.context(() => {
      // Section title
      gsap.from("[data-services-title]", {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // Each service item staggered
      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        const title = item.querySelector(".service-title");
        const subs = item.querySelectorAll(".service-sub");
        const line = item.querySelector(".service-line");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });

        tl.from(line, {
          scaleX: 0,
          duration: 0.6,
          ease: "power3.out",
          transformOrigin: "left",
        });

        tl.from(
          title,
          {
            y: 60,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3"
        );

        tl.from(
          subs,
          {
            y: 20,
            opacity: 0,
            duration: 0.4,
            ease: "power3.out",
            stagger: 0.08,
          },
          "-=0.3"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="tjenester"
      className="section-light grain-overlay py-24 md:py-40"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-16 md:mb-24">
          <span className="utility-text text-warm-gray block mb-3" data-services-title>
            Arbeidsområder
          </span>
          <h2
            className="display-heading text-charcoal"
            style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            data-services-title
          >
            Hva vi gjør
          </h2>
        </div>

        <div className="space-y-0">
          {serviceData.map((service, i) => (
            <div
              key={service.num}
              ref={(el) => {
                if (el) itemsRef.current[i] = el;
              }}
              className="group py-8 md:py-12"
            >
              <div className="service-line h-[1px] bg-charcoal/15 mb-8" />
              <div className="grid md:grid-cols-12 gap-4 md:gap-8 items-start">
                <span className="utility-text text-warm-gray md:col-span-1">
                  {service.num}
                </span>
                <div className="md:col-span-5">
                  <h3
                    className="service-title display-heading text-charcoal"
                    style={{ fontSize: "clamp(1.5rem, 4vw, 3.5rem)" }}
                  >
                    {service.title}
                    {service.subtitle && (
                      <span className="block text-warm-gray" style={{ fontSize: "0.6em" }}>
                        {service.subtitle}
                      </span>
                    )}
                  </h3>
                </div>
                <div className="md:col-span-6 md:pt-2">
                  <ul className="space-y-2">
                    {service.subs.map((sub, j) => (
                      <li
                        key={j}
                        className="service-sub text-warm-gray text-sm md:text-base leading-relaxed flex items-start gap-3"
                      >
                        <span className="w-1 h-1 rounded-full bg-timber mt-2.5 shrink-0" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
