"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function AnimateOnScroll({
  children,
  className = "",
  delay = 0,
  stagger = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${visible ? "animate-rise" : "opacity-0"} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {stagger
        ? children
        : children}
    </div>
  );
}

export function AnimateStagger({
  children,
  className = "",
  baseDelay = 0,
  stepDelay = 80,
}: {
  children: ReactNode[];
  className?: string;
  baseDelay?: number;
  stepDelay?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <AnimateOnScroll key={i} delay={baseDelay + i * stepDelay}>
          {child}
        </AnimateOnScroll>
      ))}
    </div>
  );
}
