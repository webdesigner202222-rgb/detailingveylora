"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              "animate-in",
              "fade-in",
              "duration-1000"
            );
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-background pt-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-12 lg:grid-cols-[55%_45%] lg:gap-8">
          {/* Left Content */}
          <div className="animate-on-scroll flex flex-col justify-center py-12 lg:py-0">
            <span className="label-text mb-8 text-xs font-medium uppercase text-muted-foreground">
              DETAILING · WARSZAWA
            </span>

            <h1
              className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Perfekcja
              <br />
              w każdym
              <br />
              detalu.
            </h1>

            <div className="my-8 h-px w-24 bg-foreground" />

            <p className="max-w-md text-lg text-muted-foreground">
              Korekta lakieru, ochrona PPF, detailing kompleksowy.
            </p>

            <Link
              href="#kontakt"
              className="mt-10 inline-flex w-fit bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Umów bezpłatną wycenę →
            </Link>
          </div>

          {/* Right Content - Geometric */}
          <div className="animate-on-scroll relative flex items-center justify-center py-12 lg:py-0">
            {/* Large outlined circle */}
            <div className="geometric-circle relative flex h-64 w-64 items-center justify-center border border-foreground sm:h-80 sm:w-80 lg:h-96 lg:w-96">
              <div className="text-center">
                <span
                  className="text-6xl font-bold sm:text-7xl lg:text-8xl"
                  style={{ fontFamily: "var(--font-syne)" }}
                >
                  99%
                </span>
                <p className="label-text mt-4 text-xs text-muted-foreground">
                  zadowolonych klientów
                </p>
              </div>
            </div>

            {/* Decorative small square */}
            <div className="absolute -bottom-4 -right-4 h-16 w-16 border border-foreground sm:h-20 sm:w-20 lg:bottom-8 lg:right-8" />

            {/* Additional decorative element */}
            <div className="absolute -top-8 right-1/4 h-8 w-8 border border-accent lg:h-12 lg:w-12" />
          </div>
        </div>
      </div>
    </section>
  );
}
