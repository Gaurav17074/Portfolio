import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
const Hero = () => {
  return (
   <section 
   id="home"
   className="relative min-h-screen py-24 flex items-center justify-center px-6 md:px-12">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/20 blur-[150px] rounded-full"></div>
      <div className="h-40"></div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center z-10 py-20">

        {/* Left Side Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src={profile}
            alt="Gaurav Gupta"
            className="
             w-80 h-80 md:w-[420px] md:h-[420px]
              object-cover
              rounded-full
              border-4 border-purple-500
              shadow-[0_0_80px_rgba(168,85,247,0.6)]
              hover:scale-105
              transition-all
              duration-500
            "
          />
        </motion.div>

        {/* Right Side Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="text-center md:text-left"
        >
          <p className="text-purple-400 text-lg font-medium mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Gaurav Gupta
            </span>
          </h1>

          <h2 className="mt-4 text-xl md:text-2xl text-gray-300">
            Full Stack Developer | QA Engineer | Java | SQL
          </h2>
          <div className="h-10"></div>

          <p className="max-w-lg mt-6 text-gray-400 leading-relaxed">
            Final Year Computer Science student with experience in MERN Stack,
            Java and SQL. Built full-stack applications, worked on industry
            internships, and passionate about creating scalable web solutions.
          </p>

          {/* Buttons */}
          <div className="h-10"></div>
          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start"> 
            <a href="#projects"
                className="px-17 py-13  bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg">
              View Projects
              </a>

            <a
  href="final Resume 2.pdf"
  download
  className="
  px-80
  py-40
  bg-white/10
  backdrop-blur-md
  border
  border-purple-2000
  text-white
  hover:bg-purple-600
  transition
  duration-300
  inline-block
  "
>
  Download Resume
</a>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;