import { UserCog, Hammer, Sparkles, TrendingUp, BrainCircuit, Rocket } from "lucide-react";

const items = [
  { icon: UserCog, title: "Industry Experienced Trainer", desc: "Learn from a trainer with 19+ years of combined industry and academic mastery." },
  { icon: Hammer, title: "Practical Learning", desc: "Hands-on activities, real scenarios and live practice over passive theory." },
  { icon: Sparkles, title: "Personality Development", desc: "Transform body language, mindset and presence into lasting confidence." },
  { icon: TrendingUp, title: "Career Growth", desc: "Targeted coaching that translates directly into measurable career outcomes." },
  { icon: BrainCircuit, title: "NLP Techniques", desc: "Internationally certified NLP methods to rewire thinking and behavior." },
  { icon: Rocket, title: "Student Empowerment", desc: "We don't just teach — we empower lifelong, independent learners." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-20 md:py-28 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 80%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-primary-foreground">
            The Wisdom Difference
          </h2>
          <p className="mt-4 text-primary-foreground/70 text-lg">
            Six reasons learners and organizations choose us — again and again.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-xl bg-gold-gradient text-accent-foreground grid place-items-center mb-5 shadow-gold">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold text-primary-foreground">{title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/70 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
