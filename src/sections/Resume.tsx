import React from 'react';
import { Download } from 'lucide-react';

const Resume: React.FC = () => {
  return (
    <section id="resume" className="py-15 px-12 bg-gray-800">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Resume</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-6"></div>
          <p className="text-xl text-gray-400">
            Comprehensive overview of my journey, skills, and achievements
          </p>
        </div>

        <div className="bg-gray-900 border border-gray-700 p-12 rounded-3xl max-w-3xl mx-auto">
          <div className="mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Download size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-4">Download My Resume</h3>
            <p className="text-gray-400 leading-relaxed">
              Get a detailed overview of my technical skills, educational background, projects, 
              and professional journey in web development and data science.
            </p>
          </div>

          <div className="space-y-6 mb-8">
            <a
              href="../../assets/Main_CV (1).pdf"
              download
              className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-10 py-4 rounded-xl transition-all duration-300 font-semibold text-lg"
            >
              Download PDF Resume
            </a>
            <div className="flex items-center justify-center gap-4 text-sm text-gray-500">
              <span>📄 PDF Format</span>
              <span>•</span>
              <span>📅 Updated August 2025</span>
              <span>•</span>
              <span>📊 2 Pages</span>
            </div>
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8">
            <h4 className="font-semibold text-white mb-6">Quick Overview</h4>
            <div className="grid grid-cols-2 gap-6 text-sm">
              <div className="text-center">
                <div className="text-blue-400 font-medium mb-1">Education</div>
                <div className="text-gray-300">Engineering in Computer Science</div>
              </div>
              <div className="text-center">
                <div className="text-green-400 font-medium mb-1">Location</div>
                <div className="text-gray-300">Hyderabad, India</div>
              </div>
              <div className="text-center">
                <div className="text-purple-400 font-medium mb-1">Experience</div>
                <div className="text-gray-300">3+ Years Learning</div>
              </div>
              <div className="text-center">
                <div className="text-pink-400 font-medium mb-1">Focus</div>
                <div className="text-gray-300">MERN Stack & ML</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
