import React from 'react';
import { Globe, Brain, Code } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-12 bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-6">Technical Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mb-6"></div>
          <p className="text-xl text-gray-400 max-w-3xl">
            Comprehensive expertise across modern web development, data science, and machine learning technologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-blue-500/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <Globe className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Web Development</h3>
                <p className="text-gray-400 text-sm">Full-Stack MERN</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Frontend</h4>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'].map(skill => (
                    <span key={skill} className="bg-blue-500/10 border border-blue-500/30 text-blue-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {['Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Socket.io'].map(skill => (
                    <span key={skill} className="bg-green-500/10 border border-green-500/30 text-green-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Database</h4>
                <div className="flex flex-wrap gap-2">
                  {['MongoDB', 'MySQL'].map(skill => <span key={skill} className="bg-purple-500/10 border border-purple-500/30 text-purple-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <Brain className="text-purple-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Data Science & AI</h3>
                <p className="text-gray-400 text-sm">ML & Analytics</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {['Python', 'R', 'SQL', 'JavaScript'].map(skill => <span key={skill} className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">ML Frameworks</h4>
                <div className="flex flex-wrap gap-2">
                  {['PyTorch', 'Scikit-learn'].map(skill => <span key={skill} className="bg-red-500/10 border border-red-500/30 text-red-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Data Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter', 'Apache Spark'].map(skill => <span key={skill} className="bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <Code className="text-green-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Development Tools</h3>
                <p className="text-gray-400 text-sm">DevOps & Workflow</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Version Control</h4>
                <div className="flex flex-wrap gap-2">
                  {['Git', 'GitHub'].map(skill => <span key={skill} className="bg-orange-500/10 border border-orange-500/30 text-orange-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Cloud & Deploy</h4>
                <div className="flex flex-wrap gap-2">
                  {['Vercel', 'Netlify'].map(skill => <span key={skill} className="bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>

              <div>
                <h4 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Development</h4>
                <div className="flex flex-wrap gap-2">
                  {['VS Code', 'Postman', 'Webpack', 'Vite', 'ESLint'].map(skill => <span key={skill} className="bg-pink-500/10 border border-pink-500/30 text-pink-300 px-2 py-1 rounded text-xs font-medium">{skill}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
