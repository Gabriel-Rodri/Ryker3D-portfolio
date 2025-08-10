import React, { useState } from 'react';
import { ExternalLink, Github, Play, Layers, Sparkles, Eye } from 'lucide-react';

const Projects = () => {
  const [activeSection, setActiveSection] = useState('section1');
  const [hoveredProject, setHoveredProject] = useState(null);

  const section1Projects = [
    {
      title: "Cyberpunk Metropolis",
      description: "Futuristic cityscape with neon-lit skyscrapers and atmospheric lighting effects",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      tags: ["Environment", "Sci-Fi", "Lighting"],
      category: "Environment Design",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Mythical Warrior",
      description: "High-detail fantasy character with intricate armor and weapon systems",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      tags: ["Character", "Fantasy", "Sculpting"],
      category: "Character Design",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Luxury Watch Collection",
      description: "Photorealistic product visualization for premium timepiece brand",
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
      tags: ["Product", "Luxury", "Commercial"],
      category: "Product Viz",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Alien Landscape",
      description: "Otherworldly terrain with exotic flora and atmospheric phenomena",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      tags: ["Environment", "Alien", "Concept"],
      category: "Concept Art",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Mech Suit Design",
      description: "Advanced robotic exoskeleton with detailed mechanical components",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      tags: ["Mech", "Sci-Fi", "Technical"],
      category: "Hard Surface",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Crystal Cave",
      description: "Mystical underground cavern filled with luminescent crystals",
      image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg",
      tags: ["Environment", "Fantasy", "Lighting"],
      category: "Environment",
      links: { demo: "#", github: "#" }
    }
  ];

  const section2Projects = [
    {
      title: "Steampunk Airship",
      description: "Victorian-era inspired flying vessel with brass and copper details",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg",
      tags: ["Steampunk", "Vehicle", "Retro"],
      category: "Vehicle Design",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Organic Architecture",
      description: "Biomimetic building design inspired by natural forms and structures",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg",
      tags: ["Architecture", "Organic", "Concept"],
      category: "Architecture",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Abstract Sculptures",
      description: "Contemporary art pieces exploring form, space, and material interaction",
      image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg",
      tags: ["Abstract", "Art", "Sculpture"],
      category: "Art Installation",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Space Station Hub",
      description: "Modular space facility with advanced life support and docking systems",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      tags: ["Space", "Sci-Fi", "Technical"],
      category: "Sci-Fi Design",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Dragon Creature",
      description: "Majestic mythical beast with detailed scales and wing membrane",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
      tags: ["Creature", "Fantasy", "Organic"],
      category: "Creature Design",
      links: { demo: "#", github: "#" }
    },
    {
      title: "Holographic Interface",
      description: "Futuristic UI elements with glowing particles and data visualization",
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
      tags: ["UI", "Hologram", "Tech"],
      category: "Interface Design",
      links: { demo: "#", github: "#" }
    }
  ];

  const currentProjects = activeSection === 'section1' ? section1Projects : section2Projects;

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-indigo-900/20 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-40 left-20 w-64 h-64 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-gradient-to-r from-pink-500/5 to-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-purple-400 mr-4"></div>
            <Layers className="w-8 h-8 text-purple-400 animate-pulse" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-purple-400 ml-4"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400">
              My Projects
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A showcase of creative excellence and technical mastery
          </p>
        </div>

        {/* Creative Section Tabs */}
        <div className="flex justify-center mb-16">
          <div className="relative bg-gray-800/50 backdrop-blur-sm p-2 rounded-2xl border border-gray-700/50">
            <div className="flex relative">
              <button
                onClick={() => setActiveSection('section1')}
                className={`relative px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
                  activeSection === 'section1'
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Creative Studio
                </span>
                {activeSection === 'section1' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl"></div>
                )}
              </button>
              
              <button
                onClick={() => setActiveSection('section2')}
                className={`relative px-8 py-4 rounded-xl font-bold transition-all duration-300 ${
                  activeSection === 'section2'
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span className="relative z-10 flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Experimental Lab
                </span>
                {activeSection === 'section2' && (
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-xl"></div>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentProjects.map((project, index) => (
            <div 
              key={index} 
              className="group relative bg-gray-800/30 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-64">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-500/80 to-cyan-500/80 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                    {project.category}
                  </span>
                </div>
                
                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <a 
                    href={project.links.demo}
                    className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 transform hover:scale-110"
                  >
                    <Play size={16} className="text-white" />
                  </a>
                  <a 
                    href={project.links.github}
                    className="p-3 bg-white/10 backdrop-blur-sm rounded-full hover:bg-gradient-to-r hover:from-cyan-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-110"
                  >
                    <ExternalLink size={16} className="text-white" />
                  </a>
                </div>

                {/* Hover Effect Overlay */}
                {hoveredProject === index && (
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-cyan-500/20 to-pink-500/20 animate-pulse"></div>
                )}
              </div>
              
              {/* Project Info */}
              <div className="p-6 relative">
                <h3 className="text-xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-4 group-hover:text-gray-300 transition-colors duration-300">
                  {project.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span 
                      key={tagIndex}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-sm border border-gray-600/50 group-hover:border-purple-400/50 group-hover:text-purple-300 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Bottom Gradient Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-cyan-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-full border border-purple-400/30 hover:border-purple-400/50 transition-all duration-300 group cursor-pointer">
            <Github className="w-6 h-6 text-purple-400 mr-3 group-hover:animate-spin" />
            <span className="text-lg font-semibold text-gray-300 group-hover:text-white transition-colors">
              View All Projects on GitHub
            </span>
            <ExternalLink className="w-6 h-6 text-cyan-400 ml-3 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;