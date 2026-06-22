import { motion } from "framer-motion";

const About = () => {
  return (
   <section
  id="about"
  className="min-h-screen flex items-center bg-black text-white"
>
      <div className="max-w-7xl mx-auto px-6">
      
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-32"
        >
          <h2 className="text-5xl md:text-6xl font-bold leading-30" >
            About{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent leading-30">
              Me
            </span>
          </h2>
        </motion.div>

       <div className="grid lg:grid-cols-[1.3fr_0.9fr] gap-12 items-center mt-8 ">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl  p-8 md:p-10 shadow-[0_0_40px_rgba(168,85,247,0.08)] hover:border-purple-500/40 transition-all duration-300"
          >
            <div className="space-y-5`">
         <p className="text-gray-300 text-sm md:text-base leading-8">
  I'm  passionate about building
  scalable web applications and delivering seamless digital experiences.
  I enjoy transforming complex ideas into efficient, user-centric
  solutions that solve real-world problems.
</p>

<p className="text-gray-400 text-sm md:text-base leading-8">
  With expertise in Java, React.js, Node.js, Spring Boot, SQL,
  MongoDB, and REST APIs, I develop end-to-end applications ranging
  from responsive user interfaces to robust backend systems. My focus
  is on writing clean, maintainable code and building software that is
  reliable, performant, and scalable.
</p>

<p className="text-gray-400 text-sm md:text-base leading-8">
  Having worked on AI-powered healthcare platforms, emergency response
  systems, and modern web applications, I continuously strive to
  improve my engineering skills and build products that create
  meaningful impact.
</p>


            </div>
          </motion.div>

          {/* Right Side Stats */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-5"
          >
            {[
              { value: "300+", label: "DSA Problems" },
              { value: "5+", label: "Projects Built" },
              { value: "3+", label: "Internships" },
              { value: "2026", label: "Graduation" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white/5 border border-purple-500/20 rounded-2xl p-7 text-center hover:border-purple-500 hover:shadow-[0_0_25px_rgba(168,85,247,0.25)] transition-all duration-300"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-purple-400">
                  {item.value}
                </h3>

                <p className="text-gray-400 mt-2 text-sm md:text-base">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
      <div className="h-180"></div>

    </section>
  );
};

export default About;