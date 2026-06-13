import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Courses } from "@/components/site/Courses";
import { WhyUs } from "@/components/site/WhyUs";
import { Events } from "@/components/site/Events";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { Faq } from "@/components/site/Faq";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wisdom Institute of Technology — Empowerment with a Difference" },
      {
        name: "description",
        content:
          "Soft Skills Training, NLP Training, Career Guidance and Professional Development by Balachandra Kamath. Internationally certified trainer based in Bangalore.",
      },
      { property: "og:title", content: "Wisdom Institute of Technology" },
      {
        property: "og:description",
        content:
          "Empowering individuals through Soft Skills, NLP, Career Guidance and Professional Development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Manrope:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <WhyUs />
      <Events />
      <Testimonials />
      <Gallery />
      <Faq />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}
