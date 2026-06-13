import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  MessageSquare,
  Briefcase,
  Compass,
  Brain,
  CheckCircle2,
  Clock,
  Wifi,
  Award,
  Layers,
  ArrowLeft,
  Calendar,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { FloatingActions } from "@/components/site/FloatingActions";
import { RequestEnrollment } from "@/components/site/RequestEnrollment";
import type { Course } from "@/data/courses";
import { supabase } from "@/integrations/supabase/client";

const iconMap: Record<Course["icon"], typeof MessageSquare> = {
  MessageSquare,
  Briefcase,
  Compass,
  Brain,
};

type AnyCourse = Course & { isDb?: boolean };

type DbCourseRow = {
  slug: string;
  title: string;
  tagline: string;
  icon: string | null;
  duration: string | null;
  mode: string | null;
  level: string | null;
  certificate: boolean | null;
  overview: string | null;
  outcomes?: unknown;
  syllabus?: unknown;
  schedule?: unknown;
};

const COURSE_DETAIL_COLUMNS =
  "slug, title, tagline, icon, duration, mode, level, certificate, overview, outcomes, syllabus, schedule";

const COURSE_BASIC_COLUMNS =
  "slug, title, tagline, icon, duration, mode, level, certificate, overview";

export const Route = createFileRoute("/courses/$slug")({
  loader: async ({ params }) => {
    try {
      const detailResult = await supabase
        .from("courses")
        .select(COURSE_DETAIL_COLUMNS)
        .eq("slug", params.slug)
        .maybeSingle();
      let courseRow: DbCourseRow | null = detailResult.data;
      let error = detailResult.error;

      if (error && isMissingCourseDetailsColumn(error)) {
        const basic = await supabase
          .from("courses")
          .select(COURSE_BASIC_COLUMNS)
          .eq("slug", params.slug)
          .maybeSingle();
        courseRow = basic.data;
        error = basic.error;
      }

      if (error || !courseRow) throw error || new Error("Not found");

      return { course: mapDbCourse(courseRow) };
    } catch {
      throw notFound();
    }
  },

  head: ({ loaderData }) => {
    const c = loaderData?.course;
    const title = c
      ? `${c.title} — Wisdom Institute of Technology`
      : "Course — Wisdom Institute of Technology";
    const description = c?.tagline ?? "Professional training programs.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CoursePage,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center bg-background px-4 text-center">
      <div>
        <h1 className="font-display text-3xl font-bold text-foreground">Course not found</h1>
        <p className="mt-2 text-muted-foreground">The course you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 bg-gold-gradient text-accent-foreground px-5 py-2.5 rounded-full font-semibold"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </div>
  ),
});

function isCourseIcon(value: string): value is Course["icon"] {
  return ["MessageSquare", "Briefcase", "Compass", "Brain"].includes(value);
}

function mapDbCourse(data: DbCourseRow): AnyCourse {
  const outcomes = Array.isArray(data.outcomes) ? data.outcomes.filter(isString) : [];
  const syllabus = Array.isArray(data.syllabus) ? data.syllabus.filter(isSyllabusModule) : [];
  const schedule = Array.isArray(data.schedule) ? data.schedule.filter(isScheduleItem) : [];

  return {
    slug: data.slug,
    title: data.title,
    tagline: data.tagline,
    icon: data.icon && isCourseIcon(data.icon) ? data.icon : "Briefcase",
    duration: data.duration || "4 Weeks",
    mode: data.mode || "Online & Offline",
    level: data.level || "All Levels",
    certificate: data.certificate ?? true,
    overview: data.overview || data.tagline,
    outcomes,
    syllabus,
    schedule,
    isDb: true,
  };
}

function isMissingCourseDetailsColumn(err: unknown) {
  const message =
    err && typeof err === "object" && "message" in err && typeof err.message === "string"
      ? err.message
      : "";
  return message.includes("outcomes") || message.includes("syllabus") || message.includes("schedule");
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isSyllabusModule(value: unknown): value is Course["syllabus"][number] {
  return (
    !!value &&
    typeof value === "object" &&
    "module" in value &&
    typeof value.module === "string" &&
    "topics" in value &&
    Array.isArray(value.topics) &&
    value.topics.every(isString)
  );
}

function isScheduleItem(value: unknown): value is Course["schedule"][number] {
  return (
    !!value &&
    typeof value === "object" &&
    "batch" in value &&
    typeof value.batch === "string" &&
    "startDate" in value &&
    typeof value.startDate === "string" &&
    "days" in value &&
    typeof value.days === "string" &&
    "time" in value &&
    typeof value.time === "string" &&
    "seats" in value &&
    typeof value.seats === "string"
  );
}

function CoursePage() {
  const { course } = Route.useLoaderData() as { course: AnyCourse };
  const Icon = iconMap[course.icon];
  const [others, setOthers] = useState<AnyCourse[]>([]);

  useEffect(() => {
    async function loadOtherCourses() {
      try {
        const { data, error } = await supabase
          .from("courses")
          .select(COURSE_DETAIL_COLUMNS)
          .neq("slug", course.slug)
          .order("created_at", { ascending: true });
        if (error) throw error;
        setOthers((data || []).map(mapDbCourse));
      } catch {
        setOthers([]);
      }
    }

    void loadOtherCourses();
  }, [course.slug]);

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-hero-gradient text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            hash="courses"
            className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-6"
          >
            <ArrowLeft className="h-4 w-4" /> All Courses
          </Link>
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/15 text-xs font-semibold tracking-widest uppercase text-accent">
                <Icon className="h-3.5 w-3.5" /> Certified Program
              </div>
              <h1 className="mt-5 font-display text-4xl md:text-6xl font-bold leading-tight">
                {course.title}
              </h1>
              <p className="mt-5 text-lg text-white/85 leading-relaxed">{course.tagline}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#enroll"
                  className="inline-flex items-center gap-2 bg-gold-gradient text-accent-foreground px-6 py-3 rounded-full font-semibold shadow-gold hover:opacity-95 transition"
                >
                  Request Enrollment <ArrowUpRight className="h-4 w-4" />
                </a>
                {course.syllabus.length > 0 && (
                  <a
                    href="#syllabus"
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 text-white px-6 py-3 rounded-full font-semibold hover:bg-white/15 transition"
                  >
                    View Syllabus
                  </a>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:min-w-[240px]">
              {[
                { icon: Clock, label: "Duration", value: course.duration },
                { icon: Layers, label: "Level", value: course.level },
                { icon: Wifi, label: "Mode", value: course.mode },
                { icon: Award, label: "Certificate", value: course.certificate ? "Yes" : "No" },
              ].map(({ icon: I, label, value }) => (
                <div
                  key={label}
                  className="rounded-xl bg-white/10 backdrop-blur border border-white/15 p-4"
                >
                  <div className="flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-wider">
                    <I className="h-3.5 w-3.5" /> {label}
                  </div>
                  <div className="mt-1 text-white font-display font-semibold">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Outcomes */}
      {(course.overview || course.outcomes.length > 0) && (
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-10">
            <div className={course.outcomes.length > 0 ? "lg:col-span-2" : "lg:col-span-3"}>
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Overview
              </span>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
                What you'll learn
              </h2>
              <p className="mt-4 text-muted-foreground text-lg leading-relaxed whitespace-pre-line">
                {course.overview}
              </p>
            </div>
            {course.outcomes.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <h3 className="font-display text-lg font-bold text-foreground">Key Outcomes</h3>
                <ul className="mt-4 space-y-3">
                  {course.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-sm text-foreground/85">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Syllabus */}
      {course.syllabus.length > 0 && (
        <section id="syllabus" className="py-16 md:py-24 bg-muted/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Curriculum
              </span>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
                Detailed Syllabus
              </h2>
              <p className="mt-3 text-muted-foreground">
                A structured, module-wise learning path designed by industry experts.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 gap-5">
              {course.syllabus.map((m, idx) => (
                <article
                  key={m.module}
                  className="rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-elegant transition"
                >
                  <div className="flex items-start gap-3">
                    <span className="h-9 w-9 rounded-lg bg-primary text-primary-foreground grid place-items-center font-display font-bold text-sm shrink-0">
                      {idx + 1}
                    </span>
                    <h3 className="font-display text-lg font-bold text-foreground leading-snug">
                      {m.module.replace(/^Module \d+\s*—\s*/, "")}
                    </h3>
                  </div>
                  <ul className="mt-4 space-y-2 pl-12">
                    {m.topics.map((t) => (
                      <li key={t} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="text-accent">•</span> {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Schedule */}
      {course.schedule.length > 0 && (
        <section id="schedule" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                Upcoming Batches
              </span>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
                Schedule & Batches
              </h2>
              <p className="mt-3 text-muted-foreground">
                Pick a batch that fits your routine. Seats are limited to ensure personalized
                attention.
              </p>
            </div>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {course.schedule.map((s) => (
                <article
                  key={s.batch}
                  className="rounded-2xl border border-border bg-card p-6 shadow-card hover:-translate-y-1 hover:shadow-elegant transition"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-foreground">{s.batch}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent-soft text-accent-foreground">
                      {s.seats}
                    </span>
                  </div>
                  <ul className="mt-5 space-y-3 text-sm">
                    <li className="flex items-center gap-2 text-foreground/85">
                      <Calendar className="h-4 w-4 text-primary" /> Starts {s.startDate}
                    </li>
                    <li className="flex items-center gap-2 text-foreground/85">
                      <Users className="h-4 w-4 text-primary" /> {s.days}
                    </li>
                    <li className="flex items-center gap-2 text-foreground/85">
                      <Clock className="h-4 w-4 text-primary" /> {s.time}
                    </li>
                  </ul>
                  <a
                    href="#enroll"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent-foreground transition"
                  >
                    Reserve a seat <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enroll */}
      <RequestEnrollment courseTitle={course.title} />

      {others.length > 0 && (
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between flex-wrap gap-3 mb-10">
              <div>
                <span className="text-accent text-sm font-semibold tracking-widest uppercase">
                  Explore More
                </span>
                <h2 className="mt-2 font-display text-3xl md:text-4xl font-bold text-foreground">
                  Other Programs
                </h2>
              </div>
              <Link
                to="/"
                hash="courses"
                className="text-sm font-semibold text-primary inline-flex items-center gap-1.5"
              >
                View all <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((c) => {
                const OIcon = iconMap[c.icon];
                return (
                  <Link
                    key={c.slug}
                    to="/courses/$slug"
                    params={{ slug: c.slug }}
                    className="group rounded-2xl border border-border bg-card p-6 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all"
                  >
                    <div className="h-11 w-11 rounded-xl bg-primary text-primary-foreground grid place-items-center mb-4 group-hover:bg-gold-gradient group-hover:text-accent-foreground transition-colors">
                      <OIcon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-foreground">{c.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{c.tagline}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <FloatingActions />
    </main>
  );
}
