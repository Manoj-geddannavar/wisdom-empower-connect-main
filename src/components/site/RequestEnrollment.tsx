import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function RequestEnrollment({ courseTitle }: { courseTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="enroll" className="py-16 md:py-24 bg-hero-gradient text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Take the next step</span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">
            Request Enrollment
          </h2>
          <p className="mt-4 text-white/85 text-lg">
            Share your details and our program advisor will reach out within 24 hours with batch
            availability, fees, and onboarding for{" "}
            <span className="text-accent font-semibold">{courseTitle}</span>.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/85">
            {[
              "Free 15-minute counseling call",
              "Personalized batch recommendation",
              "Easy payment options & EMI",
            ].map((b) => (
              <li key={b} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" /> {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-6 md:p-8">
          {submitted ? (
            <div className="text-center py-10">
              <div className="mx-auto h-14 w-14 rounded-full bg-accent text-accent-foreground grid place-items-center">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">Request received</h3>
              <p className="mt-2 text-white/80 text-sm">
                Thank you! Our advisor will contact you shortly regarding {courseTitle}.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <input type="hidden" name="course" value={courseTitle} />
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
              </div>
              <Field label="Email" name="email" type="email" required />
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wider">
                  Preferred Mode
                </label>
                <select
                  name="mode"
                  className="w-full bg-white/10 border border-white/20 text-white rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option className="text-foreground">Online</option>
                  <option className="text-foreground">Offline</option>
                  <option className="text-foreground">Either</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wider">
                  Message (optional)
                </label>
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Anything you'd like us to know..."
                  className="w-full bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-gold-gradient text-accent-foreground px-6 py-3 rounded-full font-semibold shadow-gold hover:opacity-95 transition disabled:opacity-70"
              >
                {loading ? "Sending..." : (
                  <>
                    Send Enrollment Request <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-white/80 mb-1.5 uppercase tracking-wider">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full bg-white/10 border border-white/20 text-white placeholder-white/50 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
      />
    </div>
  );
}
