import { useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    if (!accessKey) {
      setError("Contact form is missing the Web3Forms access key.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const form = e.currentTarget;
      const formData = new FormData(form);
      formData.append("access_key", accessKey);
      formData.append("subject", "New contact message from Wisdom Institute website");
      formData.append("from_name", "Wisdom Institute Website");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = (await response.json()) as { success?: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not send message");
      }

      setLoading(false);
      setSent(true);
      form.reset();
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message");
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Get in Touch
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            Let's Start Your Journey
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Have a question or ready to enroll? We'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <a
              href="tel:9886992946"
              className="group flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant transition"
            >
              <span className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center shrink-0 group-hover:bg-gold-gradient group-hover:text-accent-foreground transition-colors">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Call us</div>
                <div className="font-display font-bold text-foreground text-lg">
                  +91 98869 92946
                </div>
              </div>
            </a>

            <a
              href="mailto:balachandrakamath@gmail.com"
              className="group flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant transition"
            >
              <span className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center shrink-0 group-hover:bg-gold-gradient group-hover:text-accent-foreground transition-colors">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="text-sm text-muted-foreground">Email us</div>
                <div className="font-display font-bold text-foreground break-all">
                  balachandrakamath@gmail.com
                </div>
              </div>
            </a>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border shadow-card">
              <span className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm text-muted-foreground">Visit us</div>
                <address className="not-italic font-display font-semibold text-foreground leading-snug">
                  Flat 101, Parijatha Apartment No. 79,
                  <br />
                  Hongasandra Mico Layout, Off Begur Road,
                  <br />
                  Bangalore — 560068
                </address>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-video">
              <iframe
                title="Wisdom Institute Location"
                src="https://www.google.com/maps?q=Hongasandra+Mico+Layout+Begur+Road+Bangalore&output=embed"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 rounded-3xl bg-card border border-border p-8 md:p-10 shadow-elegant"
          >
            <h3 className="font-display text-2xl font-bold text-foreground">Send us a message</h3>
            <p className="text-sm text-muted-foreground mt-1">We'll get back within 24 hours.</p>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Name</label>
                <input
                  required
                  maxLength={100}
                  name="name"
                  type="text"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">Phone</label>
                <input
                  required
                  maxLength={20}
                  name="phone"
                  type="tel"
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input
                required
                maxLength={255}
                name="email"
                type="email"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="you@example.com"
              />
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">
                Course of Interest
              </label>
              <select
                name="course"
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option>Communication Skills Training</option>
                <option>Interview Preparation Workshops</option>
                <option>Career Guidance Programs</option>
                <option>NLP Training</option>
                <option>Corporate / Institution Training</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="text-sm font-medium text-foreground mb-1.5 block">Message</label>
              <textarea
                required
                maxLength={1000}
                name="message"
                rows={4}
                className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                placeholder="Tell us a bit about what you're looking for..."
              />
            </div>

            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

            {error && (
              <div className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || sent}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-70 font-semibold px-6 py-3.5 rounded-full transition shadow-elegant"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-5 w-5" /> Message Sent
                </>
              ) : (
                <>
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
