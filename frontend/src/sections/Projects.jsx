import { motion } from "framer-motion";
<div className="h-40"></div>
const projects = [
  {
    title: "MediCare AI",
    description:
      "AI-powered healthcare platform that enables users to find doctors, book appointments, analyze symptoms using AI, and manage healthcare records through a secure dashboard.",

    tech: [
      "React.js",
      "Spring Boot",
      "MySQL",
      "JWT",
      "OpenAI API",
    ],

  },

   {
  title: "SOS Emergency Response System",
  description:
    "A full-stack emergency assistance platform designed to provide immediate support during critical situations. Users can trigger SOS alerts, share live GPS locations, notify emergency contacts, and connect with nearby hospitals through a secure and responsive web application.",
        tech: [
      "React.js",
      "Spring Boot",
      "MySQL",
      "JWT",
      "OpenAI API",
    ],
  },

  {
    title: "Roam AI",
    description:
      "Smart travel planning application that generates personalized itineraries using AI based on user preferences, destinations, and travel duration.",

    tech: [
      "React.js",
      "Spring Boot",
      "MySQL",
      "OpenAI API",
      "Tailwind CSS",
    ],
  },

  {
    title: "DineReserve",
    description:
      "Full-stack restaurant reservation platform allowing customers to book tables in real-time with a responsive interface and secure backend.",

    tech: [
      "Spring Boot",
      "MySQL",
      "Java",
      "REST API",
    ],
  },
];

const Projects = () => {
  return (
    <section
  id="projects"
  className="bg-black text-white py-32 mt-20 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-purple-400 uppercase tracking-[0.25em] text-sm mb-4">
            Portfolio
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            My{" "}
            <span className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </motion.div>
             <div className="h-10"></div>
        {/* Project Cards */}
        <div className="grid lg:grid-cols-3 gap-8 pl-6">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 p-10 backdrop-blur-lg hover:border-purple-500 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>
              <div className="h-2"></div>

              <p className="text-gray-400 text-[15px] leading-8 mb-6 pl-20">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8 pl-20">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-purple-500/10 border border-purple-500/30 text-purple-300 " >
                    {tech}
                  </span>
                ))}
              </div>

            </motion.div>
          ))}

        </div>

      </div>
      <div className="h-40"></div>    
    </section>
  );
};

export default Projects;    