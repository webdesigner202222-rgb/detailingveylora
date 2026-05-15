"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export function Statement() {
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
    <section
      ref={sectionRef}
      className="bg-foreground py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="animate-on-scroll mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-background sm:text-4xl lg:text-5xl xl:text-6xl">
            Twój samochód zasługuje na więcej niż myjnia automatyczna.
          </h2>

          <Link
            href="#kontakt"
            className="mt-10 inline-block text-accent transition-opacity hover:opacity-80"
          >
            Umów wycenę — to nic nie kosztuje →
          </Link>
        </div>
      </div>
    </section>
  );
}
