import founderImg from "@/assets/founder.png";
import { Award, BookOpen, BadgeCheck, Users } from "lucide-react";

const achievements = [
  { icon: BadgeCheck, text: "Internationally Certified Soft Skills Trainer" },
  { icon: Award, text: "NABET Accredited Soft Skills Trainer" },
  { icon: BookOpen, text: "NLP Master Practitioner — NFNLP USA" },
  { icon: Users, text: "Life Member — National HRD Network, Bangalore" },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            About Wisdom Institute of Technology
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            With a view to create a difference in society at large, Wisdom
            Institute of Technology came into existence in November 2022. It
            was registered in the year 2023 under Udyam Registration Govt of
            India under MSME.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-elegant aspect-[4/5]">
              <img
                src={founderImg}
                alt="Balachandra Kamath, Founder"
                loading="lazy"
                width={800}
                height={1000}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-primary/95 via-primary/60 to-transparent">
                <div className="text-accent text-xs font-semibold tracking-widest uppercase">
                  Founder
                </div>
                <div className="text-white font-display text-2xl font-bold mt-1">
                  Balachandra Kamath
                </div>
                <div className="text-white/80 text-sm">B.Com, MCA, MBA (HR)</div>
              </div>
            </div>
            <div className="hidden md:block absolute -top-6 -right-6 h-32 w-32 bg-gold-gradient rounded-2xl -z-10" />
          </div>

          <div className="lg:col-span-3 flex flex-col justify-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
              Meet Our Founder
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              A passionate educator and trainer with a unique blend of industry
              and academic expertise — committed to nurturing well-rounded
              professionals.
            </p>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="font-display text-3xl font-bold text-primary">7+</div>
                <div className="text-sm text-muted-foreground mt-1">Years in Software Industry</div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
                <div className="font-display text-3xl font-bold text-primary">12+</div>
                <div className="text-sm text-muted-foreground mt-1">Years in Academics</div>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {achievements.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-0.5 h-9 w-9 rounded-lg bg-accent-soft text-accent-foreground grid place-items-center shrink-0">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-foreground/90">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
