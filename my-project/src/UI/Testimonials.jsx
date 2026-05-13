import { motion } from "framer-motion";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Wedding Client",
    review:
      "Amazing photography and cinematic shots. Every moment was captured beautifully.",
  },
  {
    id: 2,
    name: "Priya Patil",
    role: "Portrait Client",
    review:
      "Professional work, creative angles, and great editing. Highly recommended.",
  },
  {
    id: 3,
    name: "Amit Joshi",
    role: "Event Client",
    review:
      "Delivered outstanding event coverage with excellent attention to detail.",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-zinc-950 text-white py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-amber-400 uppercase tracking-[4px] mb-3">
            Testimonials
          </p>

          <h2 className="text-3xl md:text-5xl font-bold">
            What Clients Say
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">

          {reviews.map((review) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              className="bg-black p-8 rounded-2xl border border-zinc-800"
            >
              <p className="text-gray-400 mb-6">
                "{review.review}"
              </p>

              <h3 className="font-bold text-lg">
                {review.name}
              </h3>

              <p className="text-amber-400 text-sm">
                {review.role}
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;