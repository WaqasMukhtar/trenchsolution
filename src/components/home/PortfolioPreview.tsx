import { useState } from "react";
import { ExternalLink, TrendingUp } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const categories = ["All", "SEO", "Web", "Social"];

const projects = [
  {
    title: "TechCorp Platform",
    category: "Web",
    metric: "+340% traffic",
    desc: "Full-scale SaaS platform with real-time analytics dashboard and custom CMS.",
    color: "from-primary/25 to-accent/10",
  },
  {
    title: "GreenLeaf SEO Campaign",
    category: "SEO",
    metric: "#1 ranking",
    desc: "From page 5 to #1 for 15 high-value keywords in 4 months.",
    color: "from-accent/25 to-gold/10",
  },
  {
    title: "FoodieHub Social",
    category: "Social",
    metric: "100K followers",
    desc: "Built an engaged community from scratch across Instagram and TikTok.",
    color: "from-gold/25 to-primary/10",
  },
  {
    title: "CloudBase Dashboard",
    category: "Web",
    metric: "99.9% uptime",
    desc: "Enterprise-grade dashboard serving 50K+ daily active users.",
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "EcoShop SEO",
    category: "SEO",
    metric: "+450% revenue",
    desc: "E-commerce SEO overhaul driving a 4.5x increase in organic revenue.",
    color: "from-accent/20 to-primary/10",
  },
  {
    title: "ViralLaunch Campaign",
    category: "Social",
    metric: "2M+ reach",
    desc: "Viral social campaign generating 2M+ impressions in the first week.",
    color: "from-gold/20 to-accent/10",
  },
];

const PortfolioPreview = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="section-padding" id="portfolio">
      <div className="container-custom">
        <SectionHeading
          tag="Portfolio"
          title="Projects That Speak Results"
          description="Real projects, real results. Every case study represents measurable business impact."
        />

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-sm rounded-lg font-medium transition-all ${
                active === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <ScrollReveal key={p.title} delay={i * 0.08}>
              <div className="group rounded-2xl overflow-hidden border border-border card-hover">
                <div className={`aspect-[4/3] bg-gradient-to-br ${p.color} flex items-center justify-center relative`}>
                  <span className="font-display text-lg font-semibold text-foreground/30">{p.title}</span>
                  <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <ExternalLink size={20} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">View Case Study</span>
                  </div>
                  {/* Metric badge */}
                  <span className="absolute top-3 right-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full bg-background/80 text-primary border border-primary/20 flex items-center gap-1">
                    <TrendingUp size={10} />
                    {p.metric}
                  </span>
                </div>
                <div className="p-5">
                  <span className="text-xs text-primary font-medium">{p.category}</span>
                  <h3 className="font-display font-semibold text-foreground mt-1">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioPreview;
