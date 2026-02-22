import { Star } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechCorp",
    text: "Trench Solution didn't just build our website — they engineered a revenue machine. Our organic traffic increased 340% and conversions doubled.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Founder, StartupX",
    text: "Working with them felt like having an unfair advantage. They dominated our SEO in 3 months. Every competitor is now playing catch-up.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "CMO, MediaFlow",
    text: "Their social media strategy turned our brand from invisible to viral. 100K followers in 4 months. The ROI has been absolutely insane.",
    rating: 5,
  },
];

const Testimonials = () => (
  <section className="section-padding bg-card/30">
    <div className="container-custom">
      <SectionHeading
        tag="Testimonials"
        title="What Our Clients Say"
        description="Real results from real businesses. Don't take our word for it."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <ScrollReveal key={t.name} delay={i * 0.15}>
            <div className="p-6 md:p-8 rounded-2xl bg-card border border-border h-full flex flex-col">
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} size={14} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.text}"</p>
              <div className="mt-6 pt-4 border-t border-border">
                <p className="font-display font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
