"use client";

import { useEffect, useRef } from "react";

const services = [
  {
    number: "01",
    name: "DETAILING ZEWNĘTRZNY",
    description: "Mycie, glinka, wosk",
    price: "299 zł",
  },
  {
    number: "02",
    name: "DETAILING KOMPLEKSOWY",
    description: "Zewn. + wewnętrzny",
    price: "699 zł",
  },
  {
    number: "03",
    name: "KOREKTA LAKIERU",
    description: "Usunięcie rys",
    price: "999 zł",
  },
  {
    number: "04",
    name: "FOLIA PPF",
    description: "Ochrona długoterminowa",
    price: "wycena",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "animate-in",
              "fade-in",
              "slide-in-from-bottom-4",
              "duration-700"
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el, i) => {
      (el as HTMLElement).style.animationDelay = `${i * 100}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="uslugi"
      className="bg-secondary py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <span className="label-text mb-16 block text-xs font-medium uppercase text-muted-foreground">
          — USŁUGI
        </span>

        <div className="flex flex-col" id="cennik">
          {services.map((service) => (
            <div
              key={service.number}
              className="group service-row animate-on-scroll cursor-pointer border-b border-border py-6 lg:py-8 transition-colors duration-300 hover:bg-foreground"
            >
              <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-6 lg:gap-10">
                  <span
                    className="text-2xl font-bold text-muted-foreground lg:text-3xl transition-colors duration-300 group-hover:text-background"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    {service.number}
                  </span>
                  <div>
                    <h3
                      className="text-lg font-semibold tracking-tight lg:text-xl transition-colors duration-300 group-hover:text-background"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {service.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground transition-colors duration-300 group-hover:text-background/70">
                      {service.description}
                    </p>
                  </div>
                </div>
                <span
                  className="text-xl font-bold lg:text-2xl transition-colors duration-300 group-hover:text-background"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {service.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
