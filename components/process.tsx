"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Wycena",
    description: "Bezpłatna konsultacja i wycena usługi",
  },
  {
    number: "02",
    title: "Realizacja",
    description: "Profesjonalny detailing Twojego auta",
  },
  {
    number: "03",
    title: "Odbiór",
    description: "Samochód gotowy do jazdy",
  },
];

function AnimatedCircle({ 
  isVisible, 
  delay, 
  children,
  onComplete
}: { 
  isVisible: boolean; 
  delay: number;
  children: React.ReactNode;
  onComplete?: () => void;
}) {
  const [progress, setProgress] = useState(0);
  const [showContent, setShowContent] = useState(false);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    
    const startDelay = setTimeout(() => {
      hasAnimated.current = true;
      const duration = 1500;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const p = Math.min(elapsed / duration, 1);
        
        // Ease out cubic
        const eased = 1 - Math.pow(1 - p, 3);
        setProgress(eased);
        
        if (p < 1) {
          requestAnimationFrame(animate);
        } else {
          setShowContent(true);
          onComplete?.();
        }
      };
      
      animate();
    }, delay);

    return () => clearTimeout(startDelay);
  }, [isVisible, delay, onComplete]);

  const circumference = 2 * Math.PI * 62;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 128 128">
        <circle
          cx="64"
          cy="64"
          r="62"
          fill="none"
          stroke="var(--foreground)"
          strokeWidth="0.5"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            transition: "stroke-dashoffset 0.05s linear",
          }}
        />
      </svg>
      <div
        style={{
          opacity: showContent ? 1 : 0,
          transition: "opacity 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function AnimatedLine({ isVisible, delay }: { isVisible: boolean; delay: number }) {
  const [progress, setProgress] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    
    const startDelay = setTimeout(() => {
      hasAnimated.current = true;
      const duration = 800;
      const startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const p = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - p, 2);
        setProgress(eased);
        
        if (p < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      animate();
    }, delay);

    return () => clearTimeout(startDelay);
  }, [isVisible, delay]);

  return (
    <div className="hidden lg:block absolute top-16 left-[calc(100%+1rem)] w-[calc(100%-2rem)] h-px bg-transparent">
      <div 
        className="h-full bg-border"
        style={{
          width: `${progress * 100}%`,
          transition: "width 0.05s linear",
        }}
      />
    </div>
  );
}

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [completedCircles, setCompletedCircles] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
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

  const handleCircleComplete = (index: number) => {
    setCompletedCircles((prev) => [...prev, index]);
  };

  return (
    <section ref={sectionRef} className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <span className="label-text mb-16 block text-xs font-medium uppercase text-muted-foreground">
          — JAK TO DZIAŁA
        </span>

        <div className="relative">
          <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
            {steps.map((step, index) => {
              const circleDelay = index === 0 ? 0 : 0;
              const lineDelay = 0;
              const shouldShowLine = index < steps.length - 1;
              const previousCircleComplete = index === 0 || completedCircles.includes(index - 1);
              
              return (
                <div key={step.number} className="relative">
                  <AnimatedCircle 
                    isVisible={isVisible && previousCircleComplete}
                    delay={circleDelay}
                    onComplete={() => handleCircleComplete(index)}
                  >
                    <span
                      className="text-4xl font-bold"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {step.number}
                    </span>
                  </AnimatedCircle>

                  {shouldShowLine && (
                    <AnimatedLine 
                      isVisible={completedCircles.includes(index)}
                      delay={lineDelay}
                    />
                  )}

                  <div
                    className="mt-6"
                    style={{
                      opacity: completedCircles.includes(index) ? 1 : 0,
                      transition: "opacity 0.4s cubic-bezier(0.25, 0.1, 0.25, 1)",
                    }}
                  >
                    <h3
                      className="text-xl font-semibold tracking-tight"
                      style={{ fontFamily: "var(--font-syne)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
