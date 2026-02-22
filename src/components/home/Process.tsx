import { Search, Crown, Hammer, Rocket, ChevronRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description: "Deep-dive into your brand, market, competitors, and goals to uncover opportunities.",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Crown,
    title: "Strategy",
    description: "Craft a custom roadmap combining SEO, web, and social for maximum impact.",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Hammer,
    title: "Creation",
    description: "Our experts build, design, and optimize every asset to perfection.",
    color: "from-gold/20 to-gold/5",
  },
  {
    icon: Rocket,
    title: "Launch",
    description: "Go live with confidence — fully tested, optimized, and ready to perform.",
    color: "from-primary/20 to-accent/5",
  },
  {
    icon: Crown,
    title: "Domination",
    description: "Continuous optimization, scaling, and strategy refinement for long-term growth.",
    color: "from-gold/20 to-primary/5",
  },
];

const Process = () => (
  <section className="section-padding bg-card/30" id="process">
    <div className="container-custom">
      <SectionHeading
        tag="Our Process"
        title="From Vision to Domination"
        description="A proven 5-step framework that turns ambitious ideas into market-leading results."
      />

      {/* Horizontal scroll on mobile, grid on desktop */}
      <div className="flex overflow-x-auto lg:grid lg:grid-cols-5 gap-4 lg:gap-6 pb-4 lg:pb-0 snap-x snap-mandatory scrollbar-hide">
        {steps.map((step, i) => (
          <ScrollReveal key={step.title} delay={i * 0.1} className="min-w-[260px] lg:min-w-0 snap-center">
            <div className="relative p-6 rounded-2xl bg-card border border-border h-full">
              {/* Step number */}
              <span className="font-display text-5xl font-bold text-foreground/5 absolute top-3 right-4">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-4`}>
                <step.icon size={20} className="text-foreground" />
              </div>

              <h3 className="font-display text-base font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

              {/* Connector arrow (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10">
                  <ChevronRight size={18} className="text-muted-foreground/30" />
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
