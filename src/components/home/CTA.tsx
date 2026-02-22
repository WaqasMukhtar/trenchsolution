import { ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";

const CTA = () => (
  <section className="section-padding relative overflow-hidden">
    <div className="glow-orb w-[500px] h-[500px] bg-primary/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
    <div className="container-custom relative z-10">
      <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto p-10 md:p-16 rounded-3xl bg-card border border-border animate-pulse-glow">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Ready to Build Your <span className="text-gradient">Empire?</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Stop competing. Start dominating. Let's create something that makes your industry take notice.
          </p>
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-2 px-8 py-4 text-sm font-bold rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all"
          >
            Start Your Empire Today
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default CTA;
