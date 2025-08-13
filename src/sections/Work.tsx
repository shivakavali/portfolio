import React from 'react';
import { Star, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-20 px-12 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">My Work</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mb-6"></div>
          <p className="text-lg text-gray-400 max-w-3xl">
            A curated collection of projects showcasing my expertise in full-stack development, 
            machine learning, and innovative problem-solving approaches.
          </p>
        </div>

        <div className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <Star className="text-yellow-400" size={24} />
            <h3 className="text-xl font-bold text-white">Featured Projects</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {projects.filter(p => p.featured).map((project) => (
              <div key={project.title} className="bg-gray-800 border border-gray-700 rounded-2xl overflow-hidden hover:border-gray-600 transition-all duration-500 group">
                <div className="aspect-video bg-gradient-to-br from-blue-900/30 to-purple-900/30 relative overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
                  <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                    {project.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star size={12} fill="currentColor" />
                    Featured
                  </div>
                </div>

                <div className="p-8">
                  <h4 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h4>
                  <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map(tech => (
                      <span key={tech} className="bg-gray-900 border border-gray-600 text-gray-300 px-3 py-1.5 rounded-lg text-xs font-medium hover:border-blue-500 hover:text-blue-400 transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors font-medium">
                      <Github size={16} />
                      View Code
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-medium">
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Work simplified (keeps same look) */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            </div>
            <h3 className="text-3xl font-bold text-white">Recent Work</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Same dataset from original file but inline to keep file compact */}
            {[
              {
                title: "Real-Time Chat Application",
                description: "Socket.io powered chat app with rooms, file sharing, and real-time messaging capabilities.",
                tech: ["React", "Node.js", "Socket.io", "MongoDB"],
                github: "https://github.com/shivakavali/chat-app",
                demo: "https://chat-app-demo.vercel.app",
                category: "Web App",
                date: "Aug 2025"
              },
              {
                title: "Weather Dashboard",
                description: "Modern weather application with location-based forecasts and interactive visualizations.",
                tech: ["React", "OpenWeather API", "Chart.js"],
                github: "https://github.com/shivakavali/weather-dashboard",
                demo: "https://weather-dashboard-demo.vercel.app",
                category: "Frontend",
                date: "Jul 2025"
              },
              {
                title: "Portfolio CMS",
                description: "Content management system for developers to showcase their work dynamically.",
                tech: ["Next.js", "MongoDB", "NextAuth.js"],
                github: "https://github.com/shivakavali/portfolio-cms",
                demo: "https://portfolio-cms-demo.vercel.app",
                category: "Full-Stack",
                date: "Jun 2025"
              }
            ].map(project => (
              <div key={project.title} className="bg-gray-800 border border-gray-700 rounded-xl hover:border-gray-600 transition-all duration-300 group p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs font-medium">{project.category}</div>
                  <div className="text-gray-500 text-xs">{project.date}</div>
                </div>

                <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">{project.title}</h4>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tech.map(tech => <span key={tech} className="bg-gray-900 text-gray-300 px-2 py-1 rounded text-xs">{tech}</span>)}
                </div>

                <div className="flex gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition-colors">Code</a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors">Demo</a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <a href="https://github.com/shivakavali" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 border border-gray-600 text-white px-8 py-4 rounded-xl transition-all duration-300 font-semibold">
            Explore All Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Work;
