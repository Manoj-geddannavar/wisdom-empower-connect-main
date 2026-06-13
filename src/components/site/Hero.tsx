import heroImg from "@/assets/hero-training.jpg";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Professional training session at Wisdom Institute of Technology"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 w-full">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur text-white/95 text-xs font-medium tracking-wide uppercase mb-6">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Empowerment with a Difference
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05]">
            Wisdom Institute
            <span className="block bg-gold-gradient bg-clip-text text-transparent">
              of Technology
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed">
            An organization which cares for all living beings and empowers
            individuals through Soft Skills Training, NLP Training, Career
            Guidance, and Professional Development.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#courses"
              className="group inline-flex items-center gap-2 bg-gold-gradient text-accent-foreground px-7 py-3.5 rounded-full font-semibold shadow-gold hover:scale-[1.02] transition"
            >
              Explore Programs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 border border-white/30 text-white px-7 py-3.5 rounded-full font-semibold backdrop-blur transition"
            >
              Contact Us
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { n: "19+", l: "Years Combined Experience" },
              { n: "1000+", l: "Lives Empowered" },
              { n: "4★", l: "Certified Programs" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-2xl md:text-3xl font-bold text-accent">{s.n}</div>
                <div className="text-xs md:text-sm text-white/70 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
