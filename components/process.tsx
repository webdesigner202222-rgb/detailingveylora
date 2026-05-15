"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Wycena",
    description: "Bezpłatna konsultacja i wycena usługi",
  },
  {
    number: "02",
    title: "Realizacja",
    description: "Profesjonalny detailing Twojego auta",
  },
  {
    number: "03",
    title: "Odbiór",
    description: "Samochód gotowy do jazdy",
  },
];

export function Process() {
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
      (el as HTMLElement).style.animationDelay = `${i * 150}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <span className="label-text mb-16 block text-xs font-medium uppercase text-muted-foreground">
          — JAK TO DZIAŁA
        </span>

        <div className="relative">
          {/* Connecting line - visible on larger screens */}
          <div className="absolute left-0 right-0 top-16 hidden h-px bg-border lg:block" />

          <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
            {steps.map((step) => (
              <div key={step.number} className="animate-on-scroll relative">
                {/* Number with outline only */}
                <div className="geometric-circle mb-6 flex h-32 w-32 items-center justify-center border border-foreground bg-secondary">
                  <span
                    className="text-4xl font-bold"
                    style={{ fontFamily: "var(--font-syne)" }}
                  >
                    {step.number}
                  </span>
                </div>

                <h3
                  className="text-xl font-semibold tracking-tight"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
