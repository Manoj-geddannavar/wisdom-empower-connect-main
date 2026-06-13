import { GraduationCap, Facebook, Linkedin, Instagram, Twitter, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <span className="h-11 w-11 rounded-xl bg-gold-gradient text-accent-foreground grid place-items-center shadow-gold">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display font-bold text-lg leading-tight">Wisdom Institute</div>
                <div className="text-xs tracking-widest uppercase opacity-70">of Technology</div>
              </div>
            </div>
            <p className="mt-5 text-primary-foreground/70 max-w-md leading-relaxed">
              Empowerment with a Difference — caring for all living beings and
              transforming lives through training that matters.
            </p>
            <div className="flex gap-3 mt-6">
              {[Facebook, Linkedin, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="h-10 w-10 rounded-full bg-white/10 hover:bg-accent hover:text-accent-foreground grid place-items-center transition-colors" aria-label="Social link">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/75">
              <li><a href="/#about" className="hover:text-accent transition">About</a></li>
              <li><a href="/#courses" className="hover:text-accent transition">Courses</a></li>
              <li><a href="/#events" className="hover:text-accent transition">Events</a></li>
              <li><a href="/#gallery" className="hover:text-accent transition">Gallery</a></li>
              <li><a href="/#faq" className="hover:text-accent transition">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <a href="tel:9886992946" className="hover:text-accent transition">+91 98869 92946</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 text-accent shrink-0" />
                <a href="mailto:balachandrakamath@gmail.com" className="hover:text-accent transition break-all">balachandrakamath@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-sm text-primary-foreground/60">
          <div>© {new Date().getFullYear()} Wisdom Institute of Technology. All rights reserved.</div>
          <div>Designed for excellence • www.bckamath.com</div>
        </div>
      </div>
    </footer>
  );
}
