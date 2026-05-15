"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [underlineWidth, setUnderlineWidth] = useState(0);
  const [emailHovered, setEmailHovered] = useState(false);
  const [phoneHovered, setPhoneHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            // Animate underline after a delay
            setTimeout(() => {
              setUnderlineWidth(100);
            }, 400);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="kontakt" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div 
          className="grid gap-12 lg:grid-cols-2 lg:gap-24"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
          }}
        >
          {/* Left - Headline */}
          <div>
            <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl relative inline-block">
              Porozmawiajmy.
              <span 
                className="absolute bottom-0 left-0 h-[1px] bg-foreground"
                style={{
                  width: `${underlineWidth}%`,
                  transition: "width 2s cubic-bezier(0.25, 0.1, 0.25, 1)",
                }}
              />
            </h2>
          </div>

          {/* Right - Contact Info */}
          <div className="flex flex-col justify-center">
            <div className="space-y-6">
              <div>
                <span className="label-text text-xs text-muted-foreground">
                  EMAIL
                </span>
                <p 
                  className="mt-2 font-heading text-xl font-semibold flex items-center gap-2 cursor-pointer"
                  onMouseEnter={() => setEmailHovered(true)}
                  onMouseLeave={() => setEmailHovered(false)}
                >
                  <ArrowRight 
                    className="h-4 w-4"
                    style={{
                      opacity: emailHovered ? 1 : 0,
                      transform: emailHovered ? "translateX(0)" : "translateX(-8px)",
                      transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  />
                  <span
                    style={{
                      transform: emailHovered ? "translateX(0)" : "translateX(-20px)",
                      transition: "transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  >
                    kontakt@apexdetailing.pl
                  </span>
                </p>
              </div>

              <div>
                <span className="label-text text-xs text-muted-foreground">
                  TELEFON
                </span>
                <p 
                  className="mt-2 font-heading text-xl font-semibold flex items-center gap-2 cursor-pointer"
                  onMouseEnter={() => setPhoneHovered(true)}
                  onMouseLeave={() => setPhoneHovered(false)}
                >
                  <ArrowRight 
                    className="h-4 w-4"
                    style={{
                      opacity: phoneHovered ? 1 : 0,
                      transform: phoneHovered ? "translateX(0)" : "translateX(-8px)",
                      transition: "all 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  />
                  <span
                    style={{
                      transform: phoneHovered ? "translateX(0)" : "translateX(-20px)",
                      transition: "transform 0.3s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  >
                    +48 123 456 789
                  </span>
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
