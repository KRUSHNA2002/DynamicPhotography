const express = require("express");
const router = express.Router();
const multer = require("multer");
const Gallery = require("../models/Gallery"); // import the model


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // folder to save files
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});

const upload = multer({ storage: storage });


router.get("/", async (req, res) => {
  try {
    const galleryEntry = await Gallery.find(); // ✅ await the promise
    res.status(200).json({ success: true, data: galleryEntry }); // ✅ 200 for GET
    console.log("Gallery fetched:", galleryEntry); // optional
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
router.post("/", upload.array("files", 10), async (req, res) => {
  try {
    const { category } = req.body;
    const filePaths = req.files.map(file => file.path); // save paths to DB

    const galleryEntry = new Gallery({
      category,
      gallerypics: filePaths
    });

    await galleryEntry.save();
    res.status(201).json({ message: "Gallery uploaded successfully", galleryEntry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;