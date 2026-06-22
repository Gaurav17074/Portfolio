import { motion } from "framer-motion";

const skills = [
  "Java",
  "JavaScript",
  "SQL",
  "Python",
  "React.js",
  "Node.js",
  "Express.js",
  "Spring Boot",
  "MongoDB",
  "MySQL",
  "REST APIs",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "Git",
  "GitHub",
  "Postman",
  "Docker",
  "Vercel",
  "Render",
  "JIRA",
  "Manual Testing",
  "Functional Testing",
  "API Testing",
  "Smoke Testing",
  "Sanity Testing",
  "Regression Testing",
  "Test Case Design",
  "Bug Reporting",
  "SDLC",
  "STLC",
  "DSA",
  "OOPs",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-black text-white min-h-screen py-32 scroll-mt-32"
    >
      <div className="max-w-10xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-5">
            Tech Stack
          </p>

          <h2 className="text-5xl md:text-7xl font-bold mb-20">
            My{" "}
            <span className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>

          <p className="text-gray-4000 text-lg md:text-xl max-w-8xl mx-auto mb-20 leading-24">
            Full Stack Development • Backend Engineering • API Development •
            Database Design
          </p>

          <div className="bg-white/[0.03] border border-purple-500/10 rounded-3xl p-8 md:p-12">
            <div className="flex flex-wrap justify-center gap-5">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{
                    y: -4,
                    scale: 1.05,
                  }}
                  className="
                    px-5
                    py-3
                    rounded-full
                    bg-white/5
                    border
                    border-purple-500/20
                    text-gray-300
                    backdrop-blur-md
                    hover:border-purple-500
                    hover:bg-purple-500/10
                    hover:text-white
                    transition-all
                    duration-300
                    cursor-default
                  "
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;