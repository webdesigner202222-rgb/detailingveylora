"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export function Statement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [revealedLines, setRevealedLines] = useState<boolean[]>([]);
  
  const text = "Twój samochód zasługuje na więcej niż myjnia automatyczna.";
  const words = text.split(" ");
  
  // Split into lines for the reveal effect
  const lines = [
    "Twój samochód zasługuje",
    "na więcej niż",
    "myjnia automatyczna."
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Reveal lines one by one with sweep animation
            lines.forEach((_, index) => {
              setTimeout(() => {
                setRevealedLines((prev) => {
                  const newState = [...prev];
                  newState[index] = true;
                  return newState;
                });
              }, index * 200);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-foreground py-24 lg:py-32 overflow-hidden"
    >
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          opacity: 0.03,
        }}
      />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-12 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-heading text-3xl font-bold leading-tight tracking-tight text-background sm:text-4xl lg:text-5xl xl:text-6xl">
            {lines.map((line, lineIndex) => (
              <span key={lineIndex} className="block relative overflow-hidden">
                <span
                  className="inline-block"
                  style={{
                    opacity: revealedLines[lineIndex] ? 1 : 0,
                    transition: "opacity 0.01s",
                  }}
                >
                  {line}
                </span>
                {/* Black sweep rectangle */}
                <span
                  className="absolute inset-0 bg-foreground"
                  style={{
                    transform: revealedLines[lineIndex] ? "translateX(100%)" : "translateX(0)",
                    transition: "transform 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                  }}
                />
              </span>
            ))}
          </h2>

          <Link
            href="#kontakt"
            className="mt-10 inline-block text-accent transition-opacity hover:opacity-80"
            style={{
              opacity: revealedLines[2] ? 1 : 0,
              transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
              transitionDelay: "0.3s",
            }}
          >
            Umów wycenę — to nic nie kosztuje →
          </Link>
        </div>
      </div>
    </section>
  );
}
