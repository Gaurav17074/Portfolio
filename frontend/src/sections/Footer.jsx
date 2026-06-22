
const Footer = () => {
  return (
    <footer className="bg-black border-t border-purple-500/10 mt-32 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-3xl font-bold text-white">
              Gaurav
              <span className="text-purple-400">.dev</span>
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              Full Stack Developer focused on building scalable,
              high-performance web applications.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Quick Links
            </h4>

            <div className="space-y-3">
              <a href="#about" className="block text-gray-400 hover:text-purple-400">
                About
              </a>

              <a href="#skills" className="block text-gray-400 hover:text-purple-400">
                Skills
              </a>

              <a href="#projects" className="block text-gray-400 hover:text-purple-400">
                Projects
              </a>

              <a href="#contact" className="block text-gray-400 hover:text-purple-400">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">
              Contact
            </h4>

            <div className="space-y-3 text-gray-400">
              <p>📧 gaurav731046@gmail.com</p>
              <p>📱 +91 8528532205</p>
              <p>📍 Greater Noida, India</p>
            </div>
          </div>

        </div>

        <div className="border-t border-purple-500/10 mt-10 pt-6 text-center text-gray-500">
         <div className="h-10"></div>
          © 2026 Gaurav Gupta. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
