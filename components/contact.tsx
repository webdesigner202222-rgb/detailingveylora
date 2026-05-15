"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "duration-1000");
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="kontakt" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="animate-on-scroll grid gap-12 lg:grid-cols-2 lg:gap-24">
          {/* Left - Headline */}
          <div>
            <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Porozmawiajmy.
            </h2>
          </div>

          {/* Right - Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <span className="label-text text-xs text-muted-foreground">
                  EMAIL
                </span>
                <p className="mt-2 font-heading text-xl font-semibold">
                  kontakt@apexdetailing.pl
                </p>
              </div>

              <div>
                <span className="label-text text-xs text-muted-foreground">
                  TELEFON
                </span>
                <p className="mt-2 font-heading text-xl font-semibold">
                  +48 123 456 789
                </p>
              </div>

              <div>
                <span className="label-text text-xs text-muted-foreground">
                  GODZINY OTWARCIA
                </span>
                <p className="mt-2 text-muted-foreground">
                  Pon - Pt: 8:00 - 18:00
                  <br />
                  Sob: 9:00 - 14:00
                </p>
              </div>
            </div>

            <Link
              href="mailto:kontakt@apexdetailing.pl"
              className="mt-10 inline-flex w-fit bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              Umów detailing →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
