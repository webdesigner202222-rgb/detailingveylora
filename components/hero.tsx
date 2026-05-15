"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [wordsVisible, setWordsVisible] = useState<boolean[]>([false, false, false, false]);

  // Parallax effect for hero image
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Staggered word animation on load
  useEffect(() => {
    const words = [0, 1, 2, 3];
    words.forEach((index) => {
      setTimeout(() => {
        setWordsVisible((prev) => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      }, index * 150);
    });
  }, []);

  const parallaxOffset = scrollY * 0.3;

  const headlineWords = ["Perfekcja", "w każdym", "detalu."];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-background pt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid min-h-[calc(100vh-5rem)] items-center gap-12 lg:grid-cols-[55%_45%] lg:gap-0">
          {/* Left Content */}
          <div className="flex flex-col justify-center py-12 lg:py-0 relative z-10">
            <span 
              className="label-text mb-8 text-xs font-medium uppercase text-muted-foreground"
              style={{
                opacity: wordsVisible[0] ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
              }}
            >
              DETAILING · WARSZAWA
            </span>

            <h1
              className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              {headlineWords.map((word, index) => (
                <span key={index} className="block">
                  <span
                    style={{
                      display: "inline-block",
                      opacity: wordsVisible[index] ? 1 : 0,
                      transition: `opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)`,
                    }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>

            <div 
              className="my-8 h-px w-24 bg-foreground"
              style={{
                opacity: wordsVisible[3] ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                transitionDelay: "0.1s",
              }}
            />

            <p 
              className="max-w-md text-lg text-muted-foreground"
              style={{
                opacity: wordsVisible[3] ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                transitionDelay: "0.2s",
              }}
            >
              Korekta lakieru, ochrona PPF, detailing kompleksowy.
            </p>

            <Link
              href="#kontakt"
              className="mt-10 inline-flex w-fit bg-foreground px-8 py-4 text-sm font-medium text-background transition-opacity hover:opacity-90"
              style={{
                opacity: wordsVisible[3] ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                transitionDelay: "0.3s",
              }}
            >
              Umów bezpłatną wycenę →
            </Link>
          </div>

          {/* Right Content - Hero Image + Geometric Circle */}
          <div className="relative flex items-center justify-center py-12 lg:py-0 lg:h-full">
            {/* Large hero image - right side */}
            <div 
              ref={imageRef}
              className="absolute right-0 top-0 bottom-0 w-full lg:w-[90%] h-full hidden lg:block"
              style={{
                transform: `translateY(${parallaxOffset}px)`,
                transition: "transform 0.1s cubic-bezier(0.25, 0.1, 0.25, 1)",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80"
                alt="Luxury car detail"
                fill
                className="object-cover"
                style={{ objectPosition: "center" }}
                priority
                sizes="45vw"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/80" />
            </div>

            {/* Rotating circle with 99% */}
            <div 
              className="relative z-10 flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
              style={{
                opacity: wordsVisible[2] ? 1 : 0,
                transition: "opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1)",
              }}
            >
              {/* Rotating SVG circle */}
              <svg 
                className="absolute inset-0 w-full h-full animate-spin-slow"
                viewBox="0 0 200 200"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="98"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  className="text-foreground"
                />
              </svg>
              
              <div className="text-center relative z-10 bg-background/80 backdrop-blur-sm rounded-full p-8">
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

            {/* Mobile image */}
            <div className="absolute inset-0 lg:hidden -z-10">
              <Image
                src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80"
                alt="Luxury car detail"
                fill
                className="object-cover opacity-20"
                sizes="100vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
