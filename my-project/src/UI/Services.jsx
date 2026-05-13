import { motion } from "framer-motion";
import { FaRing, FaCamera, FaBirthdayCake, FaTshirt, FaBoxOpen, FaMountain } from "react-icons/fa";

const services = [
  { id: 1, title: "Wedding Shoot", desc: "Capture your special day with timeless memories.", icon: <FaRing /> },
  { id: 2, title: "Portrait Shoot", desc: "Professional portraits with creative direction.", icon: <FaCamera /> },
  { id: 3, title: "Event Coverage", desc: "Birthdays, corporate events, parties, and more.", icon: <FaBirthdayCake /> },
  { id: 4, title: "Fashion Shoot", desc: "Creative fashion and modeling photography.", icon: <FaTshirt /> },
  { id: 5, title: "Product Photography", desc: "Highlight your products with stunning visuals.", icon: <FaBoxOpen /> },
  { id: 6, title: "Travel & Landscape", desc: "Breathtaking outdoor and travel photography.", icon: <FaMountain /> },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative min-h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598006640672-f0cc33c40702?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Services Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Heading */}
      <div className="relative z-10 text-center mb-20 pt-30">
        <p className="text-amber-400 uppercase tracking-widest mb-3 text-sm md:text-base">Services</p>
        <h2 className="text-4xl md:text-5xl font-extrabold">What I Offer</h2>
      </div>

      {/* Services Cards */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 w-full max-w-7xl px-6 md:px-12 mb-20">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative flex flex-col items-center text-center p-8 rounded-3xl bg-gradient-to-br from-white/5 via-white/10 to-white/5 backdrop-blur-xl border border-white/20 shadow-lg hover:shadow-2xl transition-all duration-300"
          >
            {/* Icon Circle with subtle gradient */}
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-gray-700/50 to-gray-600/50 text-amber-400 text-3xl mb-5 shadow-md">
              {service.icon}
            </div>

            {/* Title */}
            <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>

            {/* Description */}
            <p className="text-gray-300 text-sm md:text-base">{service.desc}</p>

            {/* Decorative Glow */}
            <div className="absolute -z-10 w-40 h-40 rounded-full bg-gradient-to-r from-gray-500/20 via-gray-600/20 to-gray-700/20 opacity-20 blur-3xl top-[-2rem] left-1/2 transform -translate-x-1/2"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;