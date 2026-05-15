"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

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
  const progressRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [revealedRows, setRevealedRows] = useState<boolean[]>(new Array(services.length).fill(false));

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !progressRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      // Calculate progress through the section
      const scrolledIntoSection = Math.max(0, -rect.top + viewportHeight * 0.3);
      const totalScrollableDistance = sectionHeight - viewportHeight * 0.4;
      const progress = Math.min(1, Math.max(0, scrolledIntoSection / totalScrollableDistance));
      
      progressRef.current.style.width = `${progress * 100}%`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Clip-path reveal animation for rows
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setTimeout(() => {
              setRevealedRows((prev) => {
                const newState = [...prev];
                newState[index] = true;
                return newState;
              });
            }, index * 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const rows = sectionRef.current?.querySelectorAll(".service-row-item");
    rows?.forEach((row) => observer.observe(row));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="uslugi"
      className="bg-secondary py-24 lg:py-32 relative"
    >
      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-border">
        <div
          ref={progressRef}
          className="h-full bg-foreground"
          style={{
            width: "0%",
            transition: "width 0.1s cubic-bezier(0.25, 0.1, 0.25, 1)",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <span className="label-text mb-16 block text-xs font-medium uppercase text-muted-foreground">
          — USŁUGI
        </span>

        <div className="flex flex-col" id="cennik">
          {services.map((service, index) => (
            <div
              key={service.number}
              data-index={index}
              className="service-row-item cursor-pointer border-b border-border py-6 lg:py-8 relative overflow-hidden"
              style={{
                clipPath: revealedRows[index] 
                  ? "inset(0 0 0 0)" 
                  : "inset(0 100% 0 0)",
                transition: "clip-path 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background fill on hover */}
              <div
                className="absolute inset-0 bg-foreground"
                style={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  transition: "opacity 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                }}
              />
              
              <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between relative z-10">
                <div className="flex items-center gap-6 lg:gap-10">
                  <span
                    className="text-2xl font-bold lg:text-3xl"
                    style={{ 
                      fontFamily: "var(--font-syne)",
                      color: hoveredIndex === index ? "var(--background)" : "var(--muted-foreground)",
                      transition: "color 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  >
                    {service.number}
                  </span>
                  <div>
                    <h3
                      className="text-lg font-semibold tracking-tight lg:text-xl"
                      style={{ 
                        fontFamily: "var(--font-syne)",
                        color: hoveredIndex === index ? "var(--background)" : "var(--foreground)",
                        transition: "color 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                      }}
                    >
                      {service.name}
                    </h3>
                    <p 
                      className="mt-1 text-sm"
                      style={{
                        color: hoveredIndex === index ? "var(--background)" : "var(--muted-foreground)",
                        transition: "color 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                      }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className="text-xl font-bold lg:text-2xl"
                    style={{ 
                      fontFamily: "var(--font-syne)",
                      color: hoveredIndex === index ? "var(--background)" : "var(--foreground)",
                      transition: "color 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  >
                    {service.price}
                  </span>
                  <ArrowRight
                    className="h-5 w-5"
                    style={{
                      color: hoveredIndex === index ? "var(--background)" : "transparent",
                      transform: hoveredIndex === index ? "translateX(0)" : "translateX(-10px)",
                      opacity: hoveredIndex === index ? 1 : 0,
                      transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
