const express = require("express");
const Course = require("../models/Course");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function serialize(c) {
  return {
    id: c._id.toString(),
    slug: c.slug,
    title: c.title,
    tagline: c.tagline,
    icon: c.icon || "Briefcase",
    duration: c.duration,
    mode: c.mode,
    level: c.level,
    overview: c.overview,
    certificate: c.certificate,
    outcomes: c.outcomes || [],
    syllabus: c.syllabus || [],
    schedule: c.schedule || [],
    created_at: c.createdAt,
  };
}

const icons = new Set(["MessageSquare", "Briefcase", "Compass", "Brain"]);

function cleanStringArray(value) {
  return Array.isArray(value) ? value.map((item) => String(item || "").trim()).filter(Boolean) : [];
}

function cleanSyllabus(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      module: String(item?.module || "").trim(),
      topics: cleanStringArray(item?.topics),
    }))
    .filter((item) => item.module || item.topics.length > 0);
}

function cleanSchedule(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => ({
      batch: String(item?.batch || "").trim(),
      startDate: String(item?.startDate || "").trim(),
      days: String(item?.days || "").trim(),
      time: String(item?.time || "").trim(),
      seats: String(item?.seats || "").trim(),
    }))
    .filter((item) => item.batch || item.startDate || item.days || item.time || item.seats);
}

router.get("/", async (_req, res) => {
  const items = await Course.find().sort({ createdAt: 1 });
  res.json({ items: items.map(serialize) });
});

router.get("/:slug", async (req, res) => {
  const c = await Course.findOne({ slug: req.params.slug });
  if (!c) return res.status(404).json({ error: "Not found" });
  res.json({ course: serialize(c) });
});

router.post("/", requireAuth, requireAdmin, async (req, res) => {
  const {
    title,
    tagline,
    icon,
    duration,
    mode,
    level,
    overview,
    certificate,
    outcomes,
    syllabus,
    schedule,
  } = req.body || {};
  if (!title) return res.status(400).json({ error: "Title required" });
  const slug = slugify(title) || `course-${Date.now()}`;
  try {
    const c = await Course.create({
      slug,
      title: title.trim(),
      tagline: (tagline || "").trim(),
      icon: icons.has(icon) ? icon : "Briefcase",
      duration: (duration || "").trim(),
      mode: (mode || "").trim(),
      level: (level || "").trim(),
      overview: (overview || "").trim(),
      certificate: typeof certificate === "boolean" ? certificate : true,
      outcomes: cleanStringArray(outcomes),
      syllabus: cleanSyllabus(syllabus),
      schedule: cleanSchedule(schedule),
    });
    res.json({ course: serialize(c) });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ error: "Slug already exists" });
    throw err;
  }
});

router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

module.exports = router;
