import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "What courses do you provide?", a: "We offer Communication Skills Training, Interview Preparation Workshops, Career Guidance Programs and Neuro Linguistic Programming (NLP) Training — all designed for students, professionals and corporates." },
  { q: "Are courses available online?", a: "Yes. All our programs are offered in both online and offline modes so you can learn from anywhere at your convenience." },
  { q: "Do you provide certifications?", a: "Absolutely. Participants receive a certificate of completion for every program, recognized for the international and NABET accreditations held by our founder." },
  { q: "How can I enroll?", a: "Simply fill out the contact form on this page or call/WhatsApp us at 98869 92946. Our team will guide you through the next steps." },
  { q: "Do you conduct workshops for colleges and companies?", a: "Yes — we regularly conduct customized workshops, seminars and training sessions for educational institutions and corporate teams." },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">FAQ</span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="rounded-2xl border border-border bg-card px-6 shadow-card"
            >
              <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:no-underline py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
