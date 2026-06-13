import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "The communication training transformed how I present in meetings. I finally feel confident speaking to senior leaders.",
    name: "Priya Sharma",
    role: "Software Engineer",
  },
  {
    quote: "The NLP sessions helped me break through years of self-doubt. Bala sir is a phenomenal mentor.",
    name: "Rahul Menon",
    role: "Management Trainee",
  },
  {
    quote: "We engaged Wisdom Institute for corporate training across three batches — feedback has been outstanding.",
    name: "Anjali Rao",
    role: "HR Manager, Tech Firm",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            Stories of Transformation
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl bg-card border border-border p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-accent/30" />
              <div className="flex gap-0.5 mb-4 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-foreground/90 leading-relaxed">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <div className="font-display font-bold text-foreground">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
