import { Clock, ArrowRight } from "lucide-react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const posts = [
  {
    title: "Why 90% of SEO Strategies Fail (And How to Fix Yours)",
    excerpt:
      "Most SEO fails because it chases quick tactics instead of the one critical line: genuine user value + long-term authority. Google now rewards trust, expertise, and real impact—while the majority still plays the old checklist game. We crossed that line years ago—building unbreakable foundations with high-E-E-A-T content, real authority, and user-first strategy. No hype, no short-term tricks: sustained rankings, higher conversions, and lower costs through honest, long-game SEO.",
    category: "SEO",
    readTime: 8,
    date: "Feb 15, 2026",
    featured: true,
    image: "/images/blog/seo-blog.jpeg",
  },
  {
    title:
      "The $1M Website Blueprint: What Top-Performing Sites Have in Common",
    excerpt:
      "We analyzed 500+ high-revenue websites and found 7 patterns they all share.",
    category: "Web Dev",
    readTime: 12,
    date: "Feb 10, 2026",
    featured: false,
    image: "/images/blog/1m website blueprint 2.jpeg",
  },
  {
    title: "Social Media in 2026: The Platforms That Actually Drive Revenue",
    excerpt:
      "Forget vanity metrics. Here's where your ideal customers are spending time and money.",
    category: "Social",
    readTime: 6,
    date: "Feb 5, 2026",
    featured: false,
    image: "/images/blog/social media in 2026.jpeg",
  },
  {
    title: "How We Helped a Startup 10x Their Revenue in 6 Months",
    excerpt:
      "A behind-the-scenes look at the strategy, execution, and results of our biggest success story.",
    category: "Case Study",
    readTime: 10,
    date: "Jan 28, 2026",
    featured: false,
    image: "/images/blog/how we helped startups.jpeg",
  },
];

const Blog = () => {
  const featured = posts.find((p) => p.featured);
  const grid = posts.filter((p) => !p.featured);

  return (
    <section className="section-padding bg-card/30" id="blog">
      <div className="container-custom">
        <SectionHeading
          tag="Blog"
          title="Insights & Strategy"
          description="Expert insights on SEO, web development, and digital marketing to fuel your growth."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Featured post */}
          {featured && (
            <ScrollReveal className="lg:row-span-2">
              <div className="group rounded-2xl overflow-hidden border border-border card-hover h-full flex flex-col">
                <div className="aspect-[16/10] flex items-center justify-center overflow-hidden bg-muted">
                  {featured.image ? (
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br from-accent/20 to-gold/10 flex items-center justify-center`}
                    >
                      <span className="font-display text-xl font-bold text-foreground/20">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {featured.category}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mt-2 group-hover:text-primary transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-3 leading-relaxed flex-1">
                    {featured.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock size={12} />
                      {featured.readTime} min read
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {featured.date}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* Grid posts */}
          {grid.map((post, i) => (
            <ScrollReveal key={post.title} delay={i * 0.1}>
              <div className="group rounded-2xl border border-border card-hover p-5 h-full flex flex-col bg-card">
                <div className="w-full h-40 rounded-lg overflow-hidden mb-4">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br from-accent/20 to-gold/10 flex items-center justify-center`}
                    >
                      <span className="text-sm font-bold text-foreground/15">
                        {post.category}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {post.category}
                </span>
                <h3 className="font-display text-base font-bold text-foreground mt-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock size={12} />
                    {post.readTime} min read
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {post.date}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
