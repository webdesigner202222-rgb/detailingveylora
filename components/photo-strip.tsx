"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const photos = [
  {
    src: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80",
    alt: "Car paint detail close-up",
  },
  {
    src: "https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?w=800&q=80",
    alt: "Premium car wheel close-up",
  },
  {
    src: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    alt: "Luxury car interior leather",
  },
];

export function PhotoStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [sectionTop, setSectionTop] = useState(0);

  useEffect(() => {
    const updateSectionTop = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setSectionTop(rect.top + window.scrollY);
      }
    };

    updateSectionTop();
    window.addEventListener("resize", updateSectionTop);
    return () => window.removeEventListener("resize", updateSectionTop);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getParallaxOffset = (index: number) => {
    const speeds = [0.9, 1, 1.1];
    const relativeScroll = scrollY - sectionTop + window.innerHeight;
    const baseOffset = relativeScroll * 0.05;
    return baseOffset * (speeds[index] - 1) * 2;
  };

  return (
    <section ref={containerRef} className="bg-background py-16 lg:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-1">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="group relative h-[300px] overflow-hidden"
              style={{
                transform: `translateY(${getParallaxOffset(index)}px)`,
                transition: "transform 0.1s cubic-bezier(0.25, 0.1, 0.25, 1)",
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-[400ms]"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
                }}
                sizes="(max-width: 640px) 100vw, 33vw"
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.transform = "scale(1.03)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.transform = "scale(1)";
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
