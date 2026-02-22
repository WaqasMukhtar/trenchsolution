import { useState, useRef } from "react";
import { Search, Globe, Share2, TrendingUp, Shield, Zap } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const services = [
  {
    icon: Search,
    title: "SEO Mastery",
    price: "$250/mo",
    description: "Data-driven SEO strategies that put you at the top of search results and keep you there.",
    features: ["Technical SEO audits", "Keyword research & strategy", "Link building", "Monthly reporting & analytics"],
    badge: "3 slots left",
    color: "from-primary/20 to-primary/5",
  },
  {
    icon: Globe,
    title: "Web Development",
    price: "$1,250",
    description: "Custom, blazing-fast websites engineered for conversion and built to scale.",
    features: ["Custom responsive design", "Performance optimization", "CMS integration", "SEO-ready architecture"],
    badge: "Rank #1 or Free",
    color: "from-accent/20 to-accent/5",
  },
  {
    icon: Share2,
    title: "Social Media",
    price: "$200/mo",
    description: "Engaging content strategies that grow your audience and transform followers into customers.",
    features: ["Content strategy & calendar", "Community management", "Paid social campaigns", "Analytics & reporting"],
    badge: "Viral ready",
    color: "from-gold/20 to-gold/5",
  },
];

/* 3D tilt effect card */
const TiltCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(600px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`);
  };

  const handleLeave = () => setTransform("perspective(600px) rotateX(0deg) rotateY(0deg)");

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ transform, transition: "transform 0.15s ease-out" }}
    >
      {children}
    </div>
  );
};

const ServicesOverview = () => (
  <section className="section-padding bg-card/30" id="services">
    <div className="container-custom">
      <SectionHeading
        tag="Our Services"
        title="Services That Build Empires"
        description="Three core pillars of digital dominance, each engineered for maximum ROI."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, i) => (
          <ScrollReveal key={service.title} delay={i * 0.12}>
            <TiltCard className="group relative p-6 md:p-8 rounded-2xl bg-card border border-border card-hover h-full flex flex-col">
              {/* Badge */}
              <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-accent/10 text-accent border border-accent/20">
                {service.badge}
              </span>

              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <service.icon size={24} className="text-foreground" />
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-1">{service.title}</h3>
              <p className="text-2xl font-bold text-gradient mb-3">{service.price}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">{service.description}</p>

              <ul className="space-y-2.5 mt-auto">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Zap size={12} className="text-primary shrink-0" />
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
                className="mt-6 w-full py-3 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all text-center block"
              >
                Get Started
              </a>
            </TiltCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesOverview;
