"use client";

import { useEffect, useRef } from "react";

const stats = [
  {
    value: "500+",
    label: "Zrealizowanych detailingów",
  },
  {
    value: "4.9",
    label: "Średnia ocena Google",
  },
  {
    value: "1-2",
    label: "Dni realizacji",
  },
];

export function Stats() {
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
    elements?.forEach((el, i) => {
      (el as HTMLElement).style.animationDelay = `${i * 150}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="animate-on-scroll text-center sm:text-left"
            >
              <span className="font-heading text-6xl font-bold tracking-tight lg:text-7xl xl:text-8xl">
                {stat.value}
              </span>
              <p className="mt-4 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
