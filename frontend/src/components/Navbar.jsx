import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          Gaurav
          <span className="text-purple-400">.dev</span>
        </h1>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-8 text-gray-300 font-medium">

          <li>
            <a
              href="#home"
              className="relative hover:text-purple-400 transition-all duration-300
              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-purple-500
              after:transition-all
              after:duration-300
              hover:after:w-full"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="relative hover:text-purple-400 transition-all duration-300
              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-purple-500
              after:transition-all
              after:duration-300
              hover:after:w-full"
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className="relative hover:text-purple-400 transition-all duration-300
              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-purple-500
              after:transition-all
              after:duration-300
              hover:after:w-full"
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className="relative hover:text-purple-400 transition-all duration-300
              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-purple-500
              after:transition-all
              after:duration-300
              hover:after:w-full"
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="relative hover:text-purple-400 transition-all duration-300
              after:content-['']
              after:absolute
              after:left-0
              after:-bottom-1
              after:h-[2px]
              after:w-0
              after:bg-purple-500
              after:transition-all
              after:duration-300
              hover:after:w-full"
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Social Icons */}
        <div className="flex gap-5 text-xl text-gray-300">

          <a
            href="https://github.com/Gaurav17074"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub
              className="
              cursor-pointer
              hover:text-purple-400
              hover:scale-110
              transition-all
              duration-300
              "
            />
          </a>

          <a
            href="https://www.linkedin.com/in/gaurav17074/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin
              className="
              cursor-pointer
              hover:text-purple-400
              hover:scale-110
              transition-all
              duration-300
              "
            />
          </a>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;