import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import logo from '../../assets/logo.png'

const Footer = () => {
  return (
    <footer className="bg-[#001529] text-white py-10 px-4 md:px-20 mt-10  bottom-0 ">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left Side: Logo */}
          <div className="flex items-center gap-2">
            <div className=" p-2 rounded-lg">
              {/* Logo Icon */}
              <img className="w-10" src={logo} alt="" />
            </div>
            <span className="text-2xl font-bold tracking-tight">HERO.IO</span>
          </div>

          {/* Right Side: Social Links */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <h4 className="text-gray-400 text-sm font-semibold uppercase tracking-widest">
              Social Links
            </h4>
            <div className="flex gap-4">
              {/* GitHub Icon */}
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FaGithub size={24} />
              </a>
              {/* LinkedIn Icon */}
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FaLinkedin size={24} />
              </a>
              {/* Facebook Icon */}
              <a href="#" className="hover:text-blue-400 transition-colors">
                <FaFacebook size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Horizontal Line */}
        <div className="border-t border-gray-700 my-8 w-full"></div>

        {/* Copyright Text */}
        <div className="text-center text-gray-400 text-sm">
          <p>Copyright © 2026 - All right reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
