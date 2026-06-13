import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  MessageSquare,
  Briefcase,
  Compass,
  Brain,
  ArrowUpRight,
  Wifi,
  MapPin,
  Award,
} from "lucide-react";
import type { Course } from "@/data/courses";
import { supabase } from "@/integrations/supabase/client";

const iconMap: Record<Course["icon"], typeof MessageSquare> = {
  MessageSquare,
  Briefcase,
  Compass,
  Brain,
};

type DbCourse = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  icon: Course["icon"];
  duration: string;
  mode: string;
  level: string;
  certificate: boolean;
};

export function Courses() {
  const [dbCourses, setDbCourses] = useState<DbCourse[]>([]);

  useEffect(() => {
    async function loadCourses() {
      try {
        const { data, error } = await supabase
          .from("courses")
          .select("id, slug, title, tagline, icon, duration, mode, level, certificate")
          .order("created_at", { ascending: true });

        if (error) throw error;
        setDbCourses(
          (data || []).map((c) => ({
            ...c,
            icon: isCourseIcon(c.icon) ? c.icon : "Briefcase",
          })),
        );
      } catch {
        setDbCourses([]);
      }
    }

    void loadCourses();
  }, []);

  return (
    <section id="courses" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Our Programs
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-foreground">
            Courses Designed to Empower
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Industry-led training programs blending practical learning with personal transformation.
          </p>
        </div>

        {dbCourses.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No courses are published yet.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dbCourses.map((c) => {
            const Icon = iconMap[c.icon] || Briefcase;
            const hasOnline = /online/i.test(c.mode);
            const hasOffline = /offline/i.test(c.mode);
            return (
              <Link
                key={c.slug}
                to="/courses/$slug"
                params={{ slug: c.slug }}
                className="group relative rounded-2xl border border-border bg-card p-7 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center mb-5 group-hover:bg-gold-gradient group-hover:text-accent-foreground transition-colors">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                  {c.tagline}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 text-xs">
                  {hasOnline && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-soft text-primary font-medium">
                      <Wifi className="h-3 w-3" /> Online
                    </span>
                  )}
                  {hasOffline && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-soft text-primary font-medium">
                      <MapPin className="h-3 w-3" /> Offline
                    </span>
                  )}
                  {!hasOnline && !hasOffline && c.mode && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-soft text-primary font-medium">
                      <MapPin className="h-3 w-3" /> {c.mode}
                    </span>
                  )}
                  {c.certificate && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-soft text-accent-foreground font-medium">
                      <Award className="h-3 w-3" /> Certified
                    </span>
                  )}
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-accent-foreground transition-colors">
                  View Course
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function isCourseIcon(value: string): value is Course["icon"] {
  return ["MessageSquare", "Briefcase", "Compass", "Brain"].includes(value);
}
