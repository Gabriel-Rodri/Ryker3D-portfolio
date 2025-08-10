import React from 'react';
import { Cuboid as Cube, Palette, Zap, Award, Code, Lightbulb, Target, Rocket } from 'lucide-react';

const About = () => {
  const skills = [
    {
      icon: <Cube className="w-8 h-8" />,
      title: "3D Modeling",
      description: "Crafting detailed and photorealistic 3D models with precision and artistry",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Texturing & Materials",
      description: "Creating lifelike surfaces and materials that bring models to life",
      color: "from-purple-400 to-pink-500"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Lighting & Rendering",
      description: "Professional lighting setups for cinematic and stunning visuals",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Excellence",
      description: "Delivering premium results that exceed industry standards",
      color: "from-green-400 to-emerald-500"
    }
  ];

  const tools = [
    { name: 'Blender', level: 95, color: 'bg-orange-500' },
    { name: 'Maya', level: 90, color: 'bg-cyan-500' },
    { name: 'ZBrush', level: 85, color: 'bg-purple-500' },
    { name: 'Substance Painter', level: 88, color: 'bg-green-500' },
    { name: 'Unreal Engine', level: 80, color: 'bg-blue-500' },
    { name: 'Unity', level: 75, color: 'bg-pink-500' }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-400/10 to-purple-400/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gradient-to-r from-pink-400/10 to-yellow-400/10 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex items-center justify-center mb-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-cyan-400 mr-4"></div>
            <Lightbulb className="w-8 h-8 text-cyan-400 animate-pulse" />
            <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-cyan-400 ml-4"></div>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              About Me
            </span>
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Passionate digital artist pushing the boundaries of 3D creativity
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="relative">
              <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full"></div>
              <div className="pl-8">
                <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  My Creative Journey
                </h3>
                <div className="space-y-6 text-gray-300">
                  <p className="text-lg leading-relaxed">
                    With over <span className="text-cyan-400 font-bold">5 years</span> of experience in 3D modeling and digital artistry, 
                    I specialize in transforming abstract concepts into stunning visual realities. My passion lies at the 
                    intersection of <span className="text-purple-400 font-bold">technology and imagination</span>.
                  </p>
                  <p className="text-lg leading-relaxed">
                    I collaborate with diverse industries including gaming, animation, architecture, and product 
                    visualization, consistently delivering <span className="text-pink-400 font-bold">exceptional results</span> that 
                    captivate audiences and exceed expectations.
                  </p>
                </div>
              </div>
            </div>

            {/* Tools & Skills Progress */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
              <h4 className="text-2xl font-bold mb-6 text-center">
                <Code className="w-6 h-6 inline mr-2 text-cyan-400" />
                Technical Expertise
              </h4>
              <div className="space-y-4">
                {tools.map((tool, index) => (
                  <div key={index} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-semibold text-gray-300 group-hover:text-white transition-colors">
                        {tool.name}
                      </span>
                      <span className="text-sm text-gray-400">{tool.level}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full ${tool.color} rounded-full transition-all duration-1000 ease-out transform origin-left`}
                        style={{ width: `${tool.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Content - Creative Visual */}
          <div className="relative">
            <div className="relative w-full h-96 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl overflow-hidden border border-gray-700/50">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative mb-6">
                    <Cube size={80} className="text-cyan-400 mx-auto animate-spin" style={{ animationDuration: '8s' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 border-2 border-purple-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Digital Craftsman</h4>
                  <p className="text-gray-300">Bringing ideas to life</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
              <div className="absolute top-8 right-8 w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
              <div className="absolute bottom-8 left-8 w-4 h-4 bg-pink-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="group relative">
              <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl"
                     style={{ backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))` }}></div>
                
                <div className={`w-16 h-16 bg-gradient-to-r ${skill.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">{skill.icon}</div>
                </div>
                
                <h4 className="text-xl font-bold mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                  {skill.title}
                </h4>
                
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {skill.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <div className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-400/30">
            <Target className="w-6 h-6 text-cyan-400 mr-3" />
            <span className="text-lg font-semibold text-gray-300">
              Ready to bring your vision to life?
            </span>
            <Rocket className="w-6 h-6 text-purple-400 ml-3 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;