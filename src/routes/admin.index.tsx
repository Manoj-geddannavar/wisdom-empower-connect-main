import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import {
  GraduationCap,
  LogOut,
  Loader2,
  Plus,
  Trash2,
  ImagePlus,
  BookOpen,
  Image as ImageIcon,
  ExternalLink,
  Pencil,
  Save,
  X,
  CalendarDays,
} from "lucide-react";
import { useAdmin, signOut } from "@/lib/use-admin";
import { supabase } from "@/integrations/supabase/client";

type CourseIcon = "MessageSquare" | "Briefcase" | "Compass" | "Brain";

type DbCourse = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  icon: CourseIcon;
  duration: string;
  mode: string;
  level: string;
  overview: string;
  certificate: boolean;
  outcomes: string[];
  syllabus: { module: string; topics: string[] }[];
  schedule: { batch: string; startDate: string; days: string; time: string; seats: string }[];
  created_at: string;
};

type GalleryImage = {
  id: string;
  image_url: string;
  caption: string | null;
  storage_path: string | null;
  created_at: string;
};

type AdminEvent = {
  id: string;
  title: string;
  tag: string;
  image_url: string | null;
  storage_path: string | null;
  sort_order: number;
  created_at: string;
};

type CourseForm = {
  title: string;
  tagline: string;
  icon: CourseIcon;
  duration: string;
  mode: string;
  level: string;
  certificate: boolean;
  overview: string;
  outcomes: string;
  syllabus: string;
  schedule: string;
};

const emptyCourseForm: CourseForm = {
  title: "",
  tagline: "",
  icon: "Briefcase",
  duration: "4 Weeks",
  mode: "Online & Offline",
  level: "All Levels",
  certificate: true,
  overview: "",
  outcomes: "",
  syllabus: "",
  schedule: "",
};

const emptyEventForm = {
  title: "",
  tag: "Workshop",
  sort_order: 0,
};

const EVENT_PHOTO_BUCKET = "gallery";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Wisdom Institute" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminDashboard,
});

function AdminDashboard() {
  const navigate = useNavigate();
  const { loading, user, isAdmin } = useAdmin();
  const [tab, setTab] = useState<"courses" | "events" | "gallery">("courses");

  useEffect(() => {
    if (loading) return;
    if (!user) navigate({ to: "/admin/login" });
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  const handleSignOut = () => {
    signOut();
    navigate({ to: "/admin/login" });
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen grid place-items-center px-4 text-center">
        <div>
          <h1 className="font-display text-2xl font-bold">Access denied</h1>
          <p className="mt-2 text-muted-foreground">Your account does not have admin privileges.</p>
          <button
            onClick={handleSignOut}
            className="mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-semibold"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="h-9 w-9 rounded-xl bg-primary text-primary-foreground grid place-items-center">
              <GraduationCap className="h-4 w-4" />
            </span>
            <div>
              <div className="font-display font-bold text-sm leading-tight">Admin Dashboard</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">
                Wisdom Institute
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" /> View site
            </Link>
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium bg-muted hover:bg-muted/80"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex gap-2 border-b border-border">
          <TabButton active={tab === "courses"} onClick={() => setTab("courses")} icon={BookOpen}>
            Courses
          </TabButton>
          <TabButton active={tab === "events"} onClick={() => setTab("events")} icon={CalendarDays}>
            Events
          </TabButton>
          <TabButton active={tab === "gallery"} onClick={() => setTab("gallery")} icon={ImageIcon}>
            Gallery
          </TabButton>
        </div>

        <div className="py-8">
          {tab === "courses" && <CoursesAdmin />}
          {tab === "events" && <EventsAdmin />}
          {tab === "gallery" && <GalleryAdmin />}
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: typeof BookOpen;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px transition-colors ${
        active
          ? "border-accent text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground"
      }`}
    >
      <Icon className="h-4 w-4" /> {children}
    </button>
  );
}

/* ---------------- Courses Admin ---------------- */

function CoursesAdmin() {
  const [items, setItems] = useState<DbCourse[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CourseForm>(emptyCourseForm);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) throw error;
      setItems((data || []).map(mapSupabaseCourse));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const baseCourse = {
        title: form.title.trim(),
        slug: slugify(form.title),
        tagline: form.tagline.trim(),
        icon: form.icon,
        duration: form.duration.trim(),
        mode: form.mode.trim(),
        level: form.level.trim(),
        certificate: form.certificate,
        overview: form.overview.trim(),
      };
      const detailFields = {
        outcomes: parseLines(form.outcomes),
        syllabus: parseSyllabus(form.syllabus),
        schedule: parseSchedule(form.schedule),
      };

      const request = editingId
        ? supabase
            .from("courses")
            .update({
              ...baseCourse,
              ...detailFields,
            })
            .eq("id", editingId)
        : supabase.from("courses").insert({
            ...baseCourse,
            ...detailFields,
          });

      const { error } = await request;

      if (error && isMissingCourseDetailsColumn(error)) {
        const retry = editingId
          ? await supabase.from("courses").update(baseCourse).eq("id", editingId)
          : await supabase.from("courses").insert(baseCourse);
        if (retry.error) throw retry.error;
        setError(
          "Course saved. Apply the Supabase SQL migration to save outcomes, syllabus, and schedule.",
        );
      } else if (error) {
        throw error;
      }

      resetCourseForm();
      await load();
    } catch (err) {
      setError(getErrorMessage(err, editingId ? "Failed to update course" : "Failed to add course"));
    } finally {
      setSubmitting(false);
    }
  };

  const onEdit = (course: DbCourse) => {
    setEditingId(course.id);
    setForm(courseToForm(course));
    setError(null);
  };

  const resetCourseForm = () => {
    setEditingId(null);
    setForm(emptyCourseForm);
  };

  const onDelete = async (id: string) => {
    if (!confirm("Delete this course?")) return;
    try {
      const { error } = await supabase.from("courses").delete().eq("id", id);
      if (error) throw error;
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete"));
    }
  };

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-8">
      <form
        onSubmit={onSubmit}
        className="rounded-2xl bg-card border border-border p-6 shadow-card h-fit"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            {editingId ? (
              <Pencil className="h-5 w-5 text-accent" />
            ) : (
              <Plus className="h-5 w-5 text-accent" />
            )}
            {editingId ? "Update Course" : "Add a Course"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetCourseForm}
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-medium hover:bg-muted/80"
            >
              <X className="h-4 w-4" /> Cancel
            </button>
          )}
        </div>
        <div className="mt-5 space-y-4">
          <Field label="Title">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Tagline">
            <input
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="input"
            />
          </Field>
          <div className="grid grid-cols-[1fr_auto] gap-3 items-end">
            <Field label="Icon">
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value as CourseIcon })}
                className="input"
              >
                <option value="Briefcase">Briefcase</option>
                <option value="MessageSquare">Communication</option>
                <option value="Compass">Guidance</option>
                <option value="Brain">NLP</option>
              </select>
            </Field>
            <label className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={form.certificate}
                onChange={(e) => setForm({ ...form, certificate: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
              Certificate
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Duration">
              <input
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                className="input"
              />
            </Field>
            <Field label="Level">
              <input
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className="input"
              />
            </Field>
          </div>
          <Field label="Mode">
            <input
              value={form.mode}
              onChange={(e) => setForm({ ...form, mode: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Overview">
            <textarea
              rows={4}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Key Outcomes">
            <textarea
              rows={4}
              value={form.outcomes}
              onChange={(e) => setForm({ ...form, outcomes: e.target.value })}
              placeholder="One outcome per line"
              className="input"
            />
          </Field>
          <Field label="Syllabus">
            <textarea
              rows={5}
              value={form.syllabus}
              onChange={(e) => setForm({ ...form, syllabus: e.target.value })}
              placeholder="Module 1: Topic one, Topic two"
              className="input"
            />
          </Field>
          <Field label="Schedule">
            <textarea
              rows={4}
              value={form.schedule}
              onChange={(e) => setForm({ ...form, schedule: e.target.value })}
              placeholder="Weekend Batch | 20 Jun 2026 | Sat-Sun | 10 AM - 1 PM | 15 seats"
              className="input"
            />
          </Field>

          {error && <div className="text-sm text-destructive">{error}</div>}

          <button
            disabled={submitting}
            className="w-full bg-gold-gradient text-accent-foreground py-2.5 rounded-full font-semibold shadow-gold disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {!submitting && (editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />)}
            {editingId ? "Update Course" : "Add Course"}
          </button>
        </div>
      </form>

      <div>
        <h2 className="font-display text-lg font-bold mb-4">Existing Courses ({items.length})</h2>
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No admin-added courses yet. Add your first one on the left.
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((c) => (
              <li
                key={c.id}
                className="rounded-2xl bg-card border border-border p-5 shadow-card flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-foreground">{c.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{c.tagline}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="px-2 py-0.5 rounded-full bg-muted">{c.duration}</span>
                    <span className="px-2 py-0.5 rounded-full bg-muted">{c.level}</span>
                    <span className="px-2 py-0.5 rounded-full bg-muted">{c.mode}</span>
                    {c.certificate && (
                      <span className="px-2 py-0.5 rounded-full bg-accent-soft text-accent-foreground">
                        Certificate
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => onEdit(c)}
                    className="p-2 rounded-lg text-primary hover:bg-primary/10"
                    aria-label="Edit course"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(c.id)}
                    className="p-2 rounded-lg text-destructive hover:bg-destructive/10"
                    aria-label="Delete course"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function parseLines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function parseSyllabus(value: string) {
  return parseLines(value).map((line, index) => {
    const [moduleText, topicsText = ""] = line.split(":");
    return {
      module: moduleText.trim() || `Module ${index + 1}`,
      topics: topicsText
        .split(",")
        .map((topic) => topic.trim())
        .filter(Boolean),
    };
  });
}

function parseSchedule(value: string) {
  return parseLines(value).map((line) => {
    const [batch = "", startDate = "", days = "", time = "", seats = ""] = line
      .split("|")
      .map((part) => part.trim());
    return { batch, startDate, days, time, seats };
  });
}

function courseToForm(course: DbCourse): CourseForm {
  return {
    title: course.title,
    tagline: course.tagline,
    icon: course.icon,
    duration: course.duration,
    mode: course.mode,
    level: course.level,
    certificate: course.certificate,
    overview: course.overview,
    outcomes: course.outcomes.join("\n"),
    syllabus: course.syllabus
      .map((item) => `${item.module}: ${item.topics.join(", ")}`)
      .join("\n"),
    schedule: course.schedule
      .map((item) =>
        [item.batch, item.startDate, item.days, item.time, item.seats].filter(Boolean).join(" | "),
      )
      .join("\n"),
  };
}

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `course-${Date.now()}`
  );
}

function mapSupabaseCourse(row: {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  icon: string;
  duration: string;
  mode: string;
  level: string;
  overview: string;
  certificate: boolean;
  outcomes: unknown;
  syllabus: unknown;
  schedule: unknown;
  created_at: string;
}): DbCourse {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    icon: isCourseIcon(row.icon) ? row.icon : "Briefcase",
    duration: row.duration,
    mode: row.mode,
    level: row.level,
    overview: row.overview,
    certificate: row.certificate,
    outcomes: Array.isArray(row.outcomes) ? row.outcomes.filter(isString) : [],
    syllabus: Array.isArray(row.syllabus) ? row.syllabus.filter(isSyllabusModule) : [],
    schedule: Array.isArray(row.schedule) ? row.schedule.filter(isScheduleItem) : [],
    created_at: row.created_at,
  };
}

function isCourseIcon(value: string): value is CourseIcon {
  return ["MessageSquare", "Briefcase", "Compass", "Brain"].includes(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isSyllabusModule(value: unknown): value is DbCourse["syllabus"][number] {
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

function isScheduleItem(value: unknown): value is DbCourse["schedule"][number] {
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

function isMissingCourseDetailsColumn(err: unknown) {
  const message = getErrorMessage(err, "");
  return (
    message.includes("courses.outcomes does not exist") ||
    message.includes("outcomes") ||
    message.includes("syllabus") ||
    message.includes("schedule")
  );
}

function getErrorMessage(err: unknown, fallback: string) {
  if (err instanceof Error) return err.message;
  if (err && typeof err === "object" && "message" in err && typeof err.message === "string") {
    return err.message;
  }
  return fallback;
}

/* ---------------- Events Admin ---------------- */

function EventsAdmin() {
  const [items, setItems] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyEventForm);
  const [eventPhoto, setEventPhoto] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [eventsTableMissing, setEventsTableMissing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error) throw error;
      setItems((data || []).map(mapSupabaseEvent));
      setEventsTableMissing(false);
    } catch (err) {
      if (isMissingEventsTable(err)) {
        setEventsTableMissing(true);
        setItems([]);
        setError(null);
      } else {
        setError(getErrorMessage(err, "Failed to load events"));
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const resetEventForm = () => {
    setEditingId(null);
    setForm(emptyEventForm);
    setEventPhoto(null);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      if (eventsTableMissing) {
        throw new Error("Events table is missing. Apply the Supabase events migration first.");
      }
      const currentEvent = editingId ? items.find((item) => item.id === editingId) : null;
      const uploadedPhoto = eventPhoto ? await uploadEventPhoto(eventPhoto) : null;
      const event = {
        title: form.title.trim(),
        tag: form.tag.trim() || "Event",
        ...(uploadedPhoto
          ? { image_url: uploadedPhoto.publicUrl, storage_path: uploadedPhoto.storagePath }
          : {}),
        sort_order: Number.isFinite(form.sort_order) ? form.sort_order : 0,
      };

      const { error } = editingId
        ? await supabase.from("events").update(event).eq("id", editingId)
        : await supabase.from("events").insert(event);

      if (error) throw error;
      if (uploadedPhoto && currentEvent?.storage_path) {
        await supabase.storage.from(EVENT_PHOTO_BUCKET).remove([currentEvent.storage_path]);
      }
      resetEventForm();
      await load();
    } catch (err) {
      setError(getErrorMessage(err, editingId ? "Failed to update event" : "Failed to add event"));
    } finally {
      setSubmitting(false);
    }
  };

  const onEdit = (event: AdminEvent) => {
    setEditingId(event.id);
    setForm({
      title: event.title,
      tag: event.tag,
      sort_order: event.sort_order,
    });
    setEventPhoto(null);
    setError(null);
  };

  const onDelete = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      if (eventsTableMissing) {
        throw new Error("Events table is missing. Apply the Supabase events migration first.");
      }
      const event = items.find((item) => item.id === id);
      const { error } = await supabase.from("events").delete().eq("id", id);
      if (error) throw error;
      if (event?.storage_path) {
        await supabase.storage.from(EVENT_PHOTO_BUCKET).remove([event.storage_path]);
      }
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete event"));
    }
  };

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-8">
      <form
        onSubmit={onSubmit}
        className="rounded-2xl bg-card border border-border p-6 shadow-card h-fit"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold flex items-center gap-2">
            {editingId ? (
              <Pencil className="h-5 w-5 text-accent" />
            ) : (
              <Plus className="h-5 w-5 text-accent" />
            )}
            {editingId ? "Update Event" : "Add an Event"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetEventForm}
              className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-medium hover:bg-muted/80"
            >
              <X className="h-4 w-4" /> Cancel
            </button>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <Field label="Title">
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="input"
            />
          </Field>
          <Field label="Tag">
            <input
              value={form.tag}
              onChange={(e) => setForm({ ...form, tag: e.target.value })}
              placeholder="Workshop, Seminar, Bootcamp"
              className="input"
            />
          </Field>
          <Field label={editingId ? "Photo (optional replacement)" : "Photo"}>
            <input
              type="file"
              accept="image/*"
              required={!editingId}
              onChange={(e) => setEventPhoto(e.target.files?.[0] || null)}
              className="input"
            />
          </Field>
          <Field label="Sort Order">
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              className="input"
            />
          </Field>

          {error && <div className="text-sm text-destructive">{error}</div>}

          <button
            disabled={submitting}
            className="w-full bg-gold-gradient text-accent-foreground py-2.5 rounded-full font-semibold shadow-gold disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {!submitting && (editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />)}
            {editingId ? "Update Event" : "Add Event"}
          </button>
        </div>
      </form>

      <div>
        <h2 className="font-display text-lg font-bold mb-4">Events ({items.length})</h2>
        {eventsTableMissing ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-muted-foreground">
            <h3 className="font-display text-lg font-bold text-foreground">
              Events table is not created yet
            </h3>
            <p className="mt-2 text-sm">
              Apply the Supabase migration at{" "}
              <span className="font-mono text-foreground">
                supabase/migrations/20260605002000_add_events_table.sql
              </span>{" "}
              and refresh this page.
            </p>
          </div>
        ) : loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading...
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No events yet. Add your first one on the left.
          </div>
        ) : (
          <ul className="space-y-3">
            {items.map((event) => (
              <li
                key={event.id}
                className="rounded-2xl bg-card border border-border p-5 shadow-card flex items-start justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold text-foreground">{event.title}</h3>
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-semibold text-accent-foreground">
                      {event.tag}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>Sort {event.sort_order}</span>
                  </div>
                  {event.image_url && (
                    <img
                      src={event.image_url}
                      alt={event.title}
                      className="mt-3 h-20 w-32 rounded-lg object-cover"
                    />
                  )}
                </div>
                <div className="flex shrink-0 gap-1">
                  <button
                    onClick={() => onEdit(event)}
                    className="p-2 rounded-lg text-primary hover:bg-primary/10"
                    aria-label="Edit event"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(event.id)}
                    className="p-2 rounded-lg text-destructive hover:bg-destructive/10"
                    aria-label="Delete event"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function isMissingEventsTable(err: unknown) {
  const message = getErrorMessage(err, "");
  return (
    message.includes("public.events") ||
    message.includes("schema cache") ||
    message.includes("events") && message.includes("Could not find the table")
  );
}

async function uploadEventPhoto(file: File) {
  const extension = file.name.split(".").pop() || "jpg";
  const storagePath = `${createUploadId()}.${extension}`;
  const { error: uploadError } = await supabase.storage
    .from(EVENT_PHOTO_BUCKET)
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const {
    data: { publicUrl },
  } = supabase.storage.from(EVENT_PHOTO_BUCKET).getPublicUrl(storagePath);

  return { publicUrl, storagePath };
}

function mapSupabaseEvent(row: {
  id: string;
  title: string;
  tag: string;
  image_url: string | null;
  storage_path: string | null;
  sort_order: number;
  created_at: string;
}): AdminEvent {
  return {
    id: row.id,
    title: row.title,
    tag: row.tag,
    image_url: row.image_url,
    storage_path: row.storage_path,
    sort_order: row.sort_order,
    created_at: row.created_at,
  };
}

/* ---------------- Gallery Admin ---------------- */

function GalleryAdmin() {
  const [items, setItems] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [caption, setCaption] = useState("");
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [editingCaption, setEditingCaption] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("gallery_images")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setItems(
        (data || []).map((img) => ({
          id: img.id,
          image_url: img.image_url,
          caption: img.caption,
          storage_path: img.storage_path,
          created_at: img.created_at,
        })),
      );
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
      const extension = file.name.split(".").pop() || "jpg";
      const path = `${createUploadId()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("gallery").upload(path, file, {
        cacheControl: "3600",
        upsert: false,
      });

      if (uploadError) throw uploadError;

      const {
        data: { publicUrl },
      } = supabase.storage.from("gallery").getPublicUrl(path);

      const { error: insertError } = await supabase.from("gallery_images").insert({
        image_url: publicUrl,
        storage_path: path,
        caption: caption.trim() || null,
      });

      if (insertError) {
        await supabase.storage.from("gallery").remove([path]);
        throw insertError;
      }

      setCaption("");
      e.target.value = "";
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Upload failed"));
    } finally {
      setUploading(false);
    }
  };

  const onDelete = async (img: GalleryImage) => {
    if (!confirm("Delete this photo?")) return;
    try {
      const { error } = await supabase.from("gallery_images").delete().eq("id", img.id);
      if (error) throw error;
      if (img.storage_path) {
        await supabase.storage.from("gallery").remove([img.storage_path]);
      }
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete"));
    }
  };

  const onEditImage = (img: GalleryImage) => {
    setEditingImageId(img.id);
    setEditingCaption(img.caption || "");
    setError(null);
  };

  const onUpdateImage = async (id: string) => {
    try {
      const { error } = await supabase
        .from("gallery_images")
        .update({ caption: editingCaption.trim() || null })
        .eq("id", id);
      if (error) throw error;
      setEditingImageId(null);
      setEditingCaption("");
      await load();
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update photo"));
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-card border border-border p-6 shadow-card">
        <h2 className="font-display text-lg font-bold flex items-center gap-2">
          <ImagePlus className="h-5 w-5 text-accent" /> Upload a Photo
        </h2>
        <div className="mt-5 grid sm:grid-cols-[1fr_auto] gap-3 items-end">
          <Field label="Caption (optional)">
            <input
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Communication Skills Batch 2026"
              className="input"
            />
          </Field>
          <label className="inline-flex items-center justify-center gap-2 bg-gold-gradient text-accent-foreground px-5 py-2.5 rounded-full font-semibold shadow-gold cursor-pointer disabled:opacity-60">
            {uploading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ImagePlus className="h-4 w-4" />
            )}
            {uploading ? "Uploading…" : "Choose Image"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              disabled={uploading}
              onChange={onUpload}
            />
          </label>
        </div>
        {error && <div className="mt-3 text-sm text-destructive">{error}</div>}
      </div>

      <div>
        <h2 className="font-display text-lg font-bold mb-4">Photos ({items.length})</h2>
        {loading ? (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading…
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center text-muted-foreground">
            No photos yet. Upload your first one above.
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {items.map((img) => (
              <div
                key={img.id}
                className="mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-card border border-border"
              >
                <div className="group relative bg-muted">
                  <img
                    src={img.image_url}
                    alt={img.caption ?? "Gallery"}
                    className="h-auto w-full"
                  />
                  {img.caption && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-xs text-white">
                      {img.caption}
                    </div>
                  )}
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEditImage(img)}
                      className="p-2 rounded-lg bg-background/90 text-primary"
                      aria-label="Edit photo"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(img)}
                      className="p-2 rounded-lg bg-background/90 text-destructive"
                      aria-label="Delete photo"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {editingImageId === img.id && (
                  <div className="space-y-2 p-3">
                    <input
                      value={editingCaption}
                      onChange={(e) => setEditingCaption(e.target.value)}
                      placeholder="Caption"
                      className="input"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => onUpdateImage(img.id)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground"
                      >
                        <Save className="h-4 w-4" /> Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingImageId(null);
                          setEditingCaption("");
                        }}
                        className="inline-flex items-center justify-center rounded-full bg-muted px-3 py-2 text-sm font-semibold"
                        aria-label="Cancel edit"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

function createUploadId() {
  return (
    globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
  );
}
