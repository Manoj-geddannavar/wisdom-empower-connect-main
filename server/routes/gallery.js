const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const GalleryImage = require("../models/GalleryImage");
const { requireAuth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

const uploadsDir = path.join(__dirname, "..", "uploads");
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || ".jpg";
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!/^image\//.test(file.mimetype)) return cb(new Error("Only image files allowed"));
    cb(null, true);
  },
});

function serialize(img, publicBase) {
  return {
    id: img._id.toString(),
    image_url: `${publicBase}/uploads/${img.storagePath}`,
    caption: img.caption,
    storage_path: img.storagePath,
    created_at: img.createdAt,
  };
}

function publicBase(req) {
  return process.env.PUBLIC_URL || `${req.protocol}://${req.get("host")}`;
}

router.get("/", async (req, res) => {
  const items = await GalleryImage.find().sort({ createdAt: -1 });
  const base = publicBase(req);
  res.json({ items: items.map((i) => serialize(i, base)) });
});

router.post(
  "/",
  requireAuth,
  requireAdmin,
  upload.single("image"),
  async (req, res) => {
    if (!req.file) return res.status(400).json({ error: "Image file required" });
    const img = await GalleryImage.create({
      imageUrl: `/uploads/${req.file.filename}`,
      storagePath: req.file.filename,
      caption: (req.body.caption || "").trim() || null,
    });
    res.json({ image: serialize(img, publicBase(req)) });
  },
);

router.delete("/:id", requireAuth, requireAdmin, async (req, res) => {
  const img = await GalleryImage.findById(req.params.id);
  if (img) {
    const file = path.join(uploadsDir, img.storagePath);
    fs.promises.unlink(file).catch(() => {});
    await img.deleteOne();
  }
  res.json({ ok: true });
});

module.exports = router;
