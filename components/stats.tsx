"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const stats = [
  {
    value: "500+",
    numericValue: 500,
    suffix: "+",
    label: "Zrealizowanych detailingów",
  },
  {
    value: "4.9",
    numericValue: 4.9,
    suffix: "",
    label: "Średnia ocena Google",
    decimals: 1,
  },
  {
    value: "1-2",
    displayValue: "1-2",
    label: "Dni realizacji",
    isRange: true,
  },
];

function ScrambleNumber({ 
  target, 
  suffix = "", 
  decimals = 0, 
  isRange = false, 
  displayValue = "",
  isVisible 
}: { 
  target: number;
  suffix?: string;
  decimals?: number;
  isRange?: boolean;
  displayValue?: string;
  isVisible: boolean;
}) {
  const [display, setDisplay] = useState("0");
  const animationRef = useRef<number | null>(null);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    if (isRange) {
      // For range values, scramble through digits then show final
      let frame = 0;
      const totalFrames = 30;
      
      const scramble = () => {
        frame++;
        if (frame < totalFrames) {
          const rand1 = Math.floor(Math.random() * 10);
          const rand2 = Math.floor(Math.random() * 10);
          setDisplay(`${rand1}-${rand2}`);
          animationRef.current = requestAnimationFrame(scramble);
        } else {
          setDisplay(displayValue);
        }
      };
      scramble();
      return;
    }

    // Scramble effect for regular numbers
    const duration = 1500;
    const startTime = Date.now();
    
    const scramble = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function
      const easeOutExpo = 1 - Math.pow(2, -10 * progress);
      
      if (progress < 1) {
        // Scramble phase - show random numbers that get closer to target
        const currentMax = target * easeOutExpo;
        const randomOffset = (1 - progress) * target * 0.3;
        const scrambledValue = Math.max(0, currentMax + (Math.random() - 0.5) * randomOffset);
        
        if (decimals > 0) {
          setDisplay(scrambledValue.toFixed(decimals));
        } else {
          setDisplay(Math.floor(scrambledValue).toString());
        }
        animationRef.current = requestAnimationFrame(scramble);
      } else {
        // Final value
        if (decimals > 0) {
          setDisplay(target.toFixed(decimals));
        } else {
          setDisplay(Math.floor(target).toString());
        }
      }
    };
    
    scramble();
  }, [target, decimals, isRange, displayValue]);

  useEffect(() => {
    if (isVisible && !hasAnimated.current) {
      animate();
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isVisible, animate]);

  return (
    <span>
      {display}{suffix}
    </span>
  );
}

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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
    <section ref={sectionRef} className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-3 sm:gap-0">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center sm:text-left relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                transitionDelay: `${index * 0.1}s`,
              }}
            >
              {/* Vertical divider */}
              {index > 0 && (
                <div 
                  className="absolute left-0 top-0 bottom-0 w-px bg-border hidden sm:block"
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transition: "opacity 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    transitionDelay: `${index * 0.15}s`,
                  }}
                />
              )}
              
              <div className={index > 0 ? "sm:pl-8 lg:pl-12" : ""}>
                <span className="font-heading text-6xl font-bold tracking-tight lg:text-7xl xl:text-8xl">
                  <ScrambleNumber 
                    target={stat.numericValue || 0}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    isRange={stat.isRange}
                    displayValue={stat.displayValue}
                    isVisible={isVisible}
                  />
                </span>
                <p className="mt-4 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
