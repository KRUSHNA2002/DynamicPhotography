import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const allPhotos = [
  {
    id: 1,
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
  },
  {
    id: 2,
    category: "Pre-Wedding",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
  },
  {
    id: 3,
    category: "Baby Shoot",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
  },
  {
    id: 4,
    category: "Model",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598",
  },
  {
    id: 5,
    category: "Wedding",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    id: 6,
    category: "Model",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  },
];

const categories = ["All", "Wedding", "Pre-Wedding", "Baby Shoot", "Model"];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPhotos =
    selectedCategory === "All"
      ? allPhotos
      : allPhotos.filter((photo) => photo.category === selectedCategory);

  return (
    <section id="portfolio" className="relative bg-black text-white py-32 px-6 md:px-12 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-amber-400 uppercase tracking-[4px] mb-3">
          Portfolio
        </p>
        <h2 className="text-3xl md:text-5xl font-bold">Our Work</h2>
      </div>

      {/* Category Tabs */}
      <div className="flex justify-center gap-6 mb-12 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              selectedCategory === cat
                ? "bg-amber-400 text-black"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
        <AnimatePresence>
          {filteredPhotos.map((photo) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-3xl cursor-pointer break-inside-avoid shadow-lg"
            >
              <img
                src={photo.image}
                alt={photo.category}
                className="w-full object-cover hover:brightness-110 transition duration-500"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;