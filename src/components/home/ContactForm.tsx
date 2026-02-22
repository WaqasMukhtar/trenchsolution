import { useState } from "react";
import { z } from "zod";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";
import { Send, CheckCircle, Rocket, Mail, Phone, MapPin, Clock } from "lucide-react";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  businessType: z.string().min(1, "Please select a business type"),
  budget: z.number().min(1000).max(50000),
  message: z.string().trim().min(1, "Message is required").max(1000),
});

const contactInfo = [
  { icon: Mail, label: "Email", value: "info@trenchsolution.com", href: "mailto:info@trenchsolution.com" },
  { icon: Phone, label: "Phone", value: "+505 608 7346", href: "tel:+5056087346" },
  { icon: MapPin, label: "Address", value: "67871 Scott City, KS, US" },
  { icon: Clock, label: "Hours", value: "Mon - Fri: 9am - 6pm PST" },
];

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [budget, setBudget] = useState(5000);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      businessType: (form.elements.namedItem("businessType") as HTMLSelectElement).value,
      budget,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const result = contactSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    // Analytics simulation
    console.log("[Trench Solution] Form submitted:", { ...data, budget: `$${data.budget}` });

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section className="section-padding" id="contact">
      <div className="container-custom">
        <SectionHeading
          tag="Contact"
          title="Let's Build Your Empire"
          description="Ready to dominate your market? Fill out the form and we'll respond within 24 hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 0.1}>
                <div className="p-4 rounded-xl bg-card border border-border flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">{item.value}</p>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}

            {/* Chat simulation */}
            <ScrollReveal delay={0.4}>
              <div className="p-4 rounded-xl bg-card border border-primary/20 mt-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-xs font-medium text-accent">We're online now</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Average response time: <span className="text-foreground font-medium">under 2 hours</span>
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <ScrollReveal>
                <div className="text-center p-12 rounded-2xl bg-card border border-primary/20">
                  <CheckCircle size={48} className="text-primary mx-auto mb-4" />
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">Mission Launched!</h3>
                  <p className="text-sm text-muted-foreground">We'll get back to you within 24 hours. Your empire awaits.</p>
                </div>
              </ScrollReveal>
            ) : (
              <ScrollReveal>
                <form onSubmit={handleSubmit} className="space-y-5 p-6 md:p-8 rounded-2xl bg-card border border-border" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        maxLength={100}
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="Your name"
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && <p id="name-error" className="text-xs text-accent mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        maxLength={255}
                        className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                        placeholder="your@email.com"
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && <p id="email-error" className="text-xs text-accent mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="businessType" className="block text-sm font-medium text-foreground mb-1.5">Business Type</label>
                    <select
                      id="businessType"
                      name="businessType"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      aria-describedby={errors.businessType ? "business-error" : undefined}
                    >
                      <option value="">Select your business type</option>
                      <option>Startup</option>
                      <option>Small Business</option>
                      <option>E-Commerce</option>
                      <option>SaaS</option>
                      <option>Enterprise</option>
                      <option>Agency</option>
                      <option>Other</option>
                    </select>
                    {errors.businessType && <p id="business-error" className="text-xs text-accent mt-1">{errors.businessType}</p>}
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-foreground mb-1.5">
                      Budget: <span className="text-primary font-bold">${budget.toLocaleString()}</span>
                    </label>
                    <input
                      id="budget"
                      type="range"
                      min={1000}
                      max={50000}
                      step={500}
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full h-2 rounded-full bg-secondary appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>$1,000</span>
                      <span>$50,000</span>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Project Details</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      maxLength={1000}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-secondary border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                      placeholder="Tell us about your project and goals..."
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && <p id="message-error" className="text-xs text-accent mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group w-full py-4 text-sm font-bold rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>Launching Mission...</>
                    ) : (
                      <>
                        <Rocket size={16} className="group-hover:translate-y-[-2px] transition-transform" />
                        Launch Mission
                      </>
                    )}
                  </button>
                </form>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
