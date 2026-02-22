import { useState } from "react";
import ScrollReveal from "../ScrollReveal";
import SectionHeading from "../SectionHeading";

const team = [
  { name: "Jason Brown", role: "Founder & CEO", superpower: "Vision & Strategy", stat: "7+ years", image: "/images/team/jason.jpeg" },
  { name: "Ryan Thomas", role: "Lead Developer", superpower: "Full-Stack Mastery", stat: "200+ sites", image: "/images/team/ryan.jpeg" },
  { name: "Jordan Fooster", role: "SEO Director", superpower: "Algorithm Whisperer", stat: "#1 rankings", image: "/images/team/jordan.jpeg" },
  ];

const FlipCard = ({ member }: { member: typeof team[0] }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative cursor-pointer h-[520px] perspective-1000"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      aria-label={`${member.name} - ${member.role}`}
      onKeyDown={(e) => e.key === "Enter" && setFlipped(!flipped)}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 rounded-2xl border border-border overflow-hidden"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="h-2/3 flex items-center justify-center overflow-hidden bg-muted">
            {member.image ? (
              <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/25 to-accent/10">
                <span className="font-display text-5xl font-bold text-foreground/15">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
            )}
          </div>
          <div className="p-4 bg-card h-1/3">
            <h3 className="font-display font-bold text-foreground text-sm">{member.name}</h3>
            <p className="text-xs text-muted-foreground">{member.role}</p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 rounded-2xl border border-primary/30 bg-card p-6 flex flex-col items-center justify-center text-center"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <span className="text-xs uppercase tracking-wider text-primary font-bold mb-2">Superpower</span>
          <h3 className="font-display text-lg font-bold text-foreground mb-1">{member.superpower}</h3>
          <p className="text-3xl font-display font-bold text-gradient mt-4">{member.stat}</p>
          <p className="text-xs text-muted-foreground mt-2">{member.name}</p>
        </div>
      </div>
    </div>
  );
};

const Team = () => (
  <section className="section-padding" id="team">
    <div className="container-custom">
      <SectionHeading
        tag="Our Team"
        title="The Minds Behind the Empire"
        description="Meet the strategists, creators, and innovators who make digital dominance a reality."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {team.map((member, i) => (
          <ScrollReveal key={member.name} delay={i * 0.08}>
            <FlipCard member={member} />
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
