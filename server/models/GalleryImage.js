const mongoose = require("mongoose");

const GalleryImageSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    storagePath: { type: String, required: true },
    caption: { type: String, default: null },
  },
  { timestamps: true },
);

module.exports = mongoose.model("GalleryImage", GalleryImageSchema);
