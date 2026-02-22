import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";

/* ── Mesh gradient canvas (60fps) ── */
const MeshCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      t += 0.003;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Violet orb
      const g1 = ctx.createRadialGradient(
        w * 0.3 + Math.sin(t) * 80, h * 0.35 + Math.cos(t * 0.7) * 60,
        0, w * 0.3, h * 0.35, w * 0.45
      );
      g1.addColorStop(0, "hsla(263,70%,66%,0.18)");
      g1.addColorStop(1, "transparent");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Coral orb
      const g2 = ctx.createRadialGradient(
        w * 0.7 + Math.cos(t * 0.8) * 60, h * 0.6 + Math.sin(t * 0.5) * 80,
        0, w * 0.7, h * 0.6, w * 0.35
      );
      g2.addColorStop(0, "hsla(350,90%,60%,0.1)");
      g2.addColorStop(1, "transparent");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // Gold orb
      const g3 = ctx.createRadialGradient(
        w * 0.5 + Math.sin(t * 1.2) * 50, h * 0.2 + Math.cos(t) * 30,
        0, w * 0.5, h * 0.2, w * 0.25
      );
      g3.addColorStop(0, "hsla(45,96%,56%,0.06)");
      g3.addColorStop(1, "transparent");
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, w, h);

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
};

/* ── Letter-by-letter text reveal ── */
const KineticText = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    {text.split("").map((char, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.04, delay: 0.4 + i * 0.03 }}
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </span>
);

/* ── Stats ticker ── */
const stats = ["500+ Projects", "$50M+ Revenue Generated", "98% Client Retention", "12+ Industries"];

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      aria-label="Hero section"
    >
      <MeshCanvas />
      <div className="bg-dot-pattern absolute inset-0 opacity-30" />

      {/* Parallax floating shapes */}
      <motion.div
        className="absolute w-16 h-16 md:w-24 md:h-24 rounded-xl border border-primary/20 top-[20%] left-[10%] opacity-20"
        animate={{
          x: mousePos.x * -30,
          y: mousePos.y * -30,
          rotate: mousePos.x * 15,
        }}
        transition={{ type: "spring", stiffness: 50 }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-12 h-12 md:w-20 md:h-20 rounded-full border border-accent/20 top-[30%] right-[15%] opacity-20"
        animate={{
          x: mousePos.x * 20,
          y: mousePos.y * 20,
        }}
        transition={{ type: "spring", stiffness: 40 }}
        aria-hidden="true"
      />
      <motion.div
        className="absolute w-10 h-10 md:w-16 md:h-16 rounded-lg border border-gold/20 bottom-[25%] left-[20%] opacity-15 rotate-45"
        animate={{
          x: mousePos.x * -15,
          y: mousePos.y * 15,
          rotate: 45 + mousePos.x * 10,
        }}
        transition={{ type: "spring", stiffness: 60 }}
        aria-hidden="true"
      />

      <div className="container-custom relative z-10 px-4 md:px-8 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-primary/10 border border-primary/20"
          >
            <Zap size={14} className="text-gold" />
            <span className="text-xs font-medium text-primary">Premium Digital Marketing Agency</span>
          </motion.div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight">
            <KineticText text="We Build Digital" />
            <br />
            <span className="text-gradient">
              <KineticText text="Empires" />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-6 text-base md:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            We don't just build websites. We build empires. From SEO dominance to 
            social media mastery — we fuel brands that refuse to be ignored.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          >
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="magnetic-btn group w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-xl bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2"
            >
              Start Your Empire
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="/#portfolio"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4 text-sm font-semibold rounded-xl border border-border text-foreground hover:bg-secondary hover:border-primary/30 transition-all text-center"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Stats ticker */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="mt-16 pt-8 border-t border-border/50 overflow-hidden"
          >
            <div className="flex animate-ticker whitespace-nowrap">
              {[...stats, ...stats].map((stat, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-3 mx-8 text-sm font-medium text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {stat}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
