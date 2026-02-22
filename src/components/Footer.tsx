import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom section-padding !py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Link to="/" className="font-display text-xl font-bold">
              <span className="text-gradient">Trench</span>
              <span className="text-foreground">Solution</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              We don't just build websites. We build empires. Premium digital marketing for ambitious brands.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Services", href: "/#services" },
                { label: "Pricing", href: "/#pricing" },
                { label: "Portfolio", href: "/#portfolio" },
                { label: "Contact", href: "/#contact" },
              ].map((item) => (
                <a key={item.label} href={item.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Services</h4>
            <div className="flex flex-col gap-2.5">
              {["SEO Mastery", "Web Development", "Social Media", "Digital Strategy"].map((s) => (
                <span key={s} className="text-sm text-muted-foreground">{s}</span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:info@trenchsolution.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={14} /> info@trenchsolution.com
              </a>
              <a href="tel:+5056087346" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Phone size={14} /> +505 608 7346
              </a>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin size={14} /> 67871 Scott City, KS, US
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© {year} Trench Solution. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Trench Solution",
            description: "Premium digital marketing agency specializing in SEO, web development, and social media management.",
            url: "https://trenchsolution.com",
            telephone: "+505) 608 7346",
            email: "info@trenchsolution.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "67871 Scott City",
              addressRegion: "KS",
              addressCountry: "US",
            },
            priceRange: "$$$",
          }),
        }}
      />
    </footer>
  );
};

export default Footer;
