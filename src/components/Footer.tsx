import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 py-12 px-12 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-center lg:text-left">
            <div className="text-gray-400 mb-2">
              © 2025 Shiva Kavali. Crafted with ❤️ using React & Tailwind CSS
            </div>
            <div className="text-gray-500 text-sm">
              Built with passion in Hyderabad, India 🇮🇳
            </div>
          </div>
          <div className="flex gap-4">
            <a href="https://github.com/shivakavali" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-800 hover:bg-black border border-gray-700 hover:border-gray-600 rounded-xl flex items-center justify-center transition-all duration-300">
              <Github size={20} className="text-gray-400 hover:text-white transition-colors" />
            </a>
            <a href="https://www.linkedin.com/in/shivakavali4991/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-gray-800 hover:bg-blue-600 border border-gray-700 hover:border-blue-500 rounded-xl flex items-center justify-center transition-all duration-300">
              <Linkedin size={20} className="text-gray-400 hover:text-white transition-colors" />
            </a>
            <a href="mailto:shivakavali4991@gmail.com" className="w-12 h-12 bg-gray-800 hover:bg-red-500 border border-gray-700 hover:border-red-500 rounded-xl flex items-center justify-center transition-all duration-300">
              <Mail size={20} className="text-gray-400 hover:text-white transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
