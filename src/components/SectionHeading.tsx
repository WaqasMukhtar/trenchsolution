import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  tag?: string;
  title: string;
  description?: string;
  center?: boolean;
}

const SectionHeading = ({ tag, title, description, center = true }: SectionHeadingProps) => (
  <ScrollReveal className={`mb-12 md:mb-16 ${center ? "text-center" : ""}`}>
    {tag && (
      <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-wider uppercase rounded-full bg-primary/10 text-primary border border-primary/20">
        {tag}
      </span>
    )}
    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-muted-foreground max-w-2xl leading-relaxed mx-auto">{description}</p>
    )}
  </ScrollReveal>
);

export default SectionHeading;
