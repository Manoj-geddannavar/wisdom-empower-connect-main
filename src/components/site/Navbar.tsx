import { useEffect, useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#courses", label: "Courses" },
  { href: "/#why", label: "Why Us" },
  { href: "/#events", label: "Events" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent",
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between">
        <a href="/#top" className="flex items-center gap-2 group">
          <span
            className={cn(
              "h-10 w-10 rounded-xl grid place-items-center transition-colors",
              scrolled ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground",
            )}
          >
            <GraduationCap className="h-5 w-5" />
          </span>
          <span
            className={cn(
              "font-display font-bold text-base sm:text-lg leading-tight",
              scrolled ? "text-foreground" : "text-white",
            )}
          >
            Wisdom Institute
            <span className="block text-[10px] sm:text-xs font-normal tracking-widest uppercase opacity-70">
              of Technology
            </span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-colors relative",
                  "after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-accent after:transition-all hover:after:w-full",
                  scrolled
                    ? "text-foreground/80 hover:text-foreground"
                    : "text-white/90 hover:text-white",
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/#contact"
          className="hidden lg:inline-flex bg-gold-gradient text-accent-foreground px-5 py-2.5 rounded-full text-sm font-semibold shadow-gold hover:opacity-95 transition"
        >
          Enroll Now
        </a>

        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "lg:hidden p-2 rounded-md",
            scrolled ? "text-foreground" : "text-white",
          )}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden bg-background border-t border-border animate-fade-in">
          <ul className="px-4 py-4 space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-3 rounded-lg text-foreground/90 hover:bg-muted font-medium"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="/#contact"
                onClick={() => setOpen(false)}
                className="block text-center mt-2 bg-gold-gradient text-accent-foreground px-5 py-3 rounded-full font-semibold"
              >
                Enroll Now
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
