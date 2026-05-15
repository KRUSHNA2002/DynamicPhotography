const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
  {
    category: { type: String, required: true },
    gallerypics: [{ type: String, required: true }] 
  },
  {
    timestamps: true // correct spelling
  }
);

module.exports = mongoose.model("Gallery", gallerySchema); 