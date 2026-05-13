import { motion } from "framer-motion";
import Testimonials from "./Testimonials";
const About = () => {
  return (

    <>
    <section
      id="about"
      className="relative bg-black text-white h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Stars Background */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-black relative">
          <div
            className="absolute w-full h-full"
            style={{
              background:
                'url("https://plus.unsplash.com/premium_photo-1682097066897-209d0d9e9ae5?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D") repeat',
              backgroundSize: "cover",
              opacity: 0.2,
            }}
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center max-w-7xl w-full gap-12 lg:mt-20 mt-60">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <p className="text-sm text-gray-400 uppercase tracking-wide mb-2 ">
            About Our Studio
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Capturing Light in the Darkness
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            At Stellar Lens Studio, we embrace the art of storytelling through photography.
            Using light, shadow, and emotion, we craft visuals that resonate and leave a lasting impression.
          </p>
          <p className="text-gray-300 mb-6">
            Our studio combines professional expertise with a cinematic vision.
            Every project turns ordinary moments into extraordinary imagery.
          </p>
        </motion.div>

        {/* Middle Circular Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex-shrink-0 w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-amber-400"
        >
          <img
            src="https://images.unsplash.com/photo-1621024994278-e409544f4085?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Studio Portrait"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          {/* Professional Stats */}
          <div className="grid grid-cols-3 gap-8 mt-8 text-center md:text-left">
            <div>
              <h3 className="text-3xl font-bold text-amber-400">300+</h3>
              <p className="text-gray-400">Clients</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-amber-400">15</h3>
              <p className="text-gray-400">Years Experience</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-amber-400">60+</h3>
              <p className="text-gray-400">Awards</p>
            </div>
          </div>
        </motion.div>

        
      </div>

      
    </section>
      <Testimonials/>

  

</>
  );
};

export default About;