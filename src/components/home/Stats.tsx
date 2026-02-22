import { useEffect, useState, useRef } from "react";
import ScrollReveal from "../ScrollReveal";

const stats = [
  { value: 500, suffix: "+", label: "Projects Delivered" },
  { value: 50, prefix: "$", suffix: "M+", label: "Revenue Generated" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 12, suffix: "+", label: "Industries Served" },
];

const Counter = ({ target, suffix, prefix }: { target: number; suffix: string; prefix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-display text-4xl md:text-5xl font-bold text-foreground">
      {prefix}{count}{suffix}
    </div>
  );
};

const Stats = () => (
  <section className="section-padding relative">
    <div className="container-custom">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.1} className="text-center">
            <Counter target={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;
