import { useState, useEffect, useRef } from "react";
import { Check, Star } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const plans = [
  {
    name: "Starter",
    monthly: 499,
    features: [
      "Basic SEO audit & setup",
      "5-page responsive website",
      "Social media setup (2 platforms)",
      "Monthly analytics report",
      "Email support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Growth",
    monthly: 1299,
    features: [
      "Advanced SEO strategy",
      "10-page custom website",
      "Social media management (4 platforms)",
      "Bi-weekly analytics & strategy",
      "Priority support",
      "A/B testing & CRO",
      "Content calendar",
    ],
    cta: "Start Growing",
    popular: true,
  },
  {
    name: "Empire",
    monthly: 2999,
    features: [
      "Full SEO domination strategy",
      "Unlimited pages + web app",
      "All social platforms managed",
      "Weekly strategy calls",
      "Dedicated account manager",
      "Custom integrations",
      "Competitor analysis",
      "24/7 priority support",
    ],
    cta: "Build Your Empire",
    popular: false,
  },
];

/* Animated price counter */
const PriceCounter = ({ value }: { value: number }) => {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    setDisplay(0);
    started.current = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const steps = 30;
          const inc = value / steps;
          const timer = setInterval(() => {
            current += inc;
            if (current >= value) {
              setDisplay(value);
              clearInterval(timer);
            } else {
              setDisplay(Math.floor(current));
            }
          }, 25);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>${display.toLocaleString()}</span>;
};

const Pricing = () => {
  const [annual, setAnnual] = useState(false);

  return (
    <section className="section-padding" id="pricing">
      <div className="container-custom">
        <SectionHeading
          tag="Pricing"
          title="Transparent, Results-Driven Pricing"
          description="Choose the plan that matches your ambition. All plans include a 30-day money-back guarantee."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <span className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative w-14 h-7 rounded-full transition-colors ${annual ? "bg-primary" : "bg-secondary"}`}
            aria-label="Toggle annual pricing"
            role="switch"
            aria-checked={annual}
          >
            <span
              className={`absolute top-0.5 w-6 h-6 rounded-full bg-foreground transition-transform ${
                annual ? "translate-x-7" : "translate-x-0.5"
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted-foreground"}`}>
            Annual <span className="text-accent text-xs font-bold">-20%</span>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => {
            const price = annual ? Math.round(plan.monthly * 0.8) : plan.monthly;
            return (
              <ScrollReveal key={plan.name} delay={i * 0.1}>
                <div
                  className={`relative p-6 md:p-8 rounded-2xl border h-full flex flex-col ${
                    plan.popular
                      ? "bg-card border-primary/40 shadow-lg shadow-primary/10"
                      : "bg-card border-border card-hover"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-primary text-primary-foreground flex items-center gap-1">
                      <Star size={10} /> Most Popular
                    </span>
                  )}

                  <h3 className="font-display text-lg font-bold text-foreground">{plan.name}</h3>
                  <div className="mt-4 mb-6">
                    <span className="font-display text-4xl md:text-5xl font-bold text-foreground">
                      <PriceCounter value={price} />
                    </span>
                    <span className="text-sm text-muted-foreground">/mo</span>
                  </div>

                  <ul className="space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check size={16} className="text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className={`mt-8 w-full py-3.5 text-sm font-semibold rounded-xl text-center block transition-all ${
                      plan.popular
                        ? "bg-primary text-primary-foreground hover:opacity-90"
                        : "border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary"
                    }`}
                  >
                    {plan.cta}
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Need a custom solution?{" "}
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-primary hover:underline font-medium"
            >
              Contact us for Enterprise pricing
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Pricing;
