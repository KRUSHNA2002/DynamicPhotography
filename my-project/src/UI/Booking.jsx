import { motion } from "framer-motion";

const Booking = () => {
  return (
    <section
      id="contact"
      className="relative text-white py-20 px-4 md:px-8 overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-5xl mx-auto z-10">

        {/* Heading */}
        <div className="text-center mb-12 mt-8">
          <p className="text-amber-400 uppercase tracking-[4px] mb-3 font-semibold">
            Book Now
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Reserve Your Session
          </h2>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6 bg-black/70 p-10 rounded-3xl shadow-2xl backdrop-blur-md"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="bg-zinc-900/80 p-4 rounded-xl outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 transition"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="bg-zinc-900/80 p-4 rounded-xl outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 transition"
          />

          <input
            type="date"
            className="bg-zinc-900/80 p-4 rounded-xl outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 transition"
          />

          <select className="bg-zinc-900/80 p-4 rounded-xl outline-none text-gray-400 focus:ring-2 focus:ring-amber-500 transition">
            <option>Select Package</option>
            <option>Wedding Shoot</option>
            <option>Portrait Shoot</option>
            <option>Event Shoot</option>
            <option>Fashion Shoot</option>
          </select>

          <textarea
            rows="5"
            placeholder="Your Message"
            className="md:col-span-2 bg-zinc-900/80 p-4 rounded-xl outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-amber-500 transition"
          ></textarea>

          <button
            className="md:col-span-2 bg-amber-500 hover:bg-amber-600 transition-colors text-black py-4 rounded-xl font-bold shadow-lg hover:shadow-xl"
          >
            Book Session
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Booking;