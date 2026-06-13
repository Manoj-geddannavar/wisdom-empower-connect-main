export type Course = {
  slug: string;
  title: string;
  tagline: string;
  icon: "MessageSquare" | "Briefcase" | "Compass" | "Brain";
  duration: string;
  mode: string;
  level: string;
  certificate: boolean;
  overview: string;
  outcomes: string[];
  syllabus: { module: string; topics: string[] }[];
  schedule: { batch: string; startDate: string; days: string; time: string; seats: string }[];
};
