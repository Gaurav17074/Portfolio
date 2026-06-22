
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="bg-black text-white py-32 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm mb-4">
            Get In Touch
          </p>

          <h2 className="text-5xl md:text-7xl font-bold">
            Contact{" "}
            <span className="bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <div className="h-12"></div>
        </motion.div>

        {/* Main Section */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">

          {/* Left Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/[0.03]  p-8 backdrop-blur-xl text-center"
          >
            <h3 className="text-3xl font-bold mb-8 text-center">
              Send Message
            </h3>
            <div className="h-5"></div>

            <div className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-100 bg-white/5 border border-purple-500/20 rounded-xl p-4 outline-none focus:border-purple-500 text-center"
              />
                <div className="h-5"></div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-100 bg-white/5 border border-purple-500/20 rounded-xl p-4 outline-none focus:border-purple-500 text-center"
              />
                <div className="h-5"></div>
              <textarea
                rows="7"
                placeholder="Your Message"
                className="w-100 bg-white/5 border border-purple-500/20 rounded-xl p-4 resize-none outline-none focus:border-purple-500 text-center"
              />

              <button
                className="w-100 py-4 rounded-xl bg-gradient-to-r from-purple-500 via-fuchsia-500 to-pink-500 font-semibold hover:scale-[1.02] transition-all
                "
              >
                Send Message
              </button>

            </div>
          </motion.div>

          {/* Right Side Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-5"
          >

            <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 p-6">
              <h3 className="text-2xl font-bold mb-3 text-center">
                Let's Connect 🚀
              </h3>
              <div className="h-5"></div>
            </div>

            <div className="bg-white/[0.03]  p-6">
              <p className="text-purple-400 text-sm uppercase tracking-wider mb-2">
                <div className="h-5"></div>
                Email
              </p>

              <a
                href="mailto:gaurav731046@gmail.com"
                className="text-gray-300 hover:text-purple-400 transition"
              >
                gaurav731046@gmail.com
              </a>
            </div>

            <div className="bg-white/[0.03]  p-6">
            <div className="h-5"></div>
              <p className="text-purple-400 text-sm uppercase tracking-wider mb-2">
                Phone
              </p>

              <a
                href="tel:+918528533205"
                className="text-gray-300 hover:text-purple-400 transition"
              >
                +91 8528532205
              </a>
            </div>

            <div className="bg-white/[0.03]  p-6">
            <div className="h-5"></div>
              <p className="text-purple-400 text-sm uppercase tracking-wider mb-2">
                Location
              </p>

              <p className="text-gray-300">
                Greater Noida, India
              </p>
            </div>

          </motion.div>

        </div>

      </div>
      <div className="h-32"></div>
    </section>
  );
};

export default Contact;

