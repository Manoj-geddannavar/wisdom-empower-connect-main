const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, default: "" },
    icon: {
      type: String,
      enum: ["MessageSquare", "Briefcase", "Compass", "Brain"],
      default: "Briefcase",
    },
    duration: { type: String, default: "" },
    mode: { type: String, default: "" },
    level: { type: String, default: "" },
    overview: { type: String, default: "" },
    certificate: { type: Boolean, default: true },
    outcomes: { type: [String], default: [] },
    syllabus: {
      type: [
        {
          module: { type: String, default: "" },
          topics: { type: [String], default: [] },
        },
      ],
      default: [],
    },
    schedule: {
      type: [
        {
          batch: { type: String, default: "" },
          startDate: { type: String, default: "" },
          days: { type: String, default: "" },
          time: { type: String, default: "" },
          seats: { type: String, default: "" },
        },
      ],
      default: [],
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Course", CourseSchema);
