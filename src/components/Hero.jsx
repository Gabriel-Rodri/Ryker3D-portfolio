import React from 'react';
import { ChevronDown, Sparkles, Zap } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
     
      <div className="text-center z-10 px-4 max-w-6xl mx-auto">
        {/* Main Title with Creative Typography */}
        <div className="mb-8">
          <div className="flex items-center justify-center mb-4 mt-10">
           
            <span className="text-cyan-400 font-mono text-lg tracking-widest">DIGITAL ARTIST</span>
            
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-6 relative">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              RYKER
            </span>
          </h1>
          
          <div className="text-2xl md:text-4xl font-bold text-white mb-4">
            <span className="inline-block animate-pulse">3D</span>
            <span className="mx-4 text-purple-400">•</span>
            <span className="inline-block animate-pulse delay-100">MODELING</span>
            <span className="mx-4 text-cyan-400">•</span>
            <span className="inline-block animate-pulse delay-200">WIZARD</span>
          </div>
        </div>

        {/* Creative Description */}
        <div className="mb-12 space-y-4">
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Transforming imagination into stunning 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold"> digital realities</span>
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Where creativity meets cutting-edge technology in the realm of 3D artistry
          </p>
        </div>
        
        {/* Creative CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full font-bold text-lg overflow-hidden transform hover:scale-105 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center justify-center">
              <Zap className="w-5 h-5 mr-2" />
              Explore My Universe
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-border rounded-full font-bold text-lg relative overflow-hidden group"
          >
            <span className="relative z-10 text-white group-hover:text-gray-900 transition-colors duration-300">
              Let's Create Magic
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400 mb-2">20+</div>
            <div className="text-gray-400 text-sm">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">2+</div>
            <div className="text-gray-400 text-sm">Years</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-pink-400 mb-2">1+</div>
            <div className="text-gray-400 text-sm">Clients</div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button 
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 group"
      >
        <div className="flex flex-col items-center">
          <div className="w-6 h-10 border-2 border-cyan-400 rounded-full mb-2 relative">
            <div className="w-1 h-3 bg-cyan-400 rounded-full absolute top-2 left-1/2 transform -translate-x-1/2 animate-pulse"></div>
          </div>
          <ChevronDown size={24} className="text-cyan-400 group-hover:text-purple-400 transition-colors" />
        </div>
      </button>
    </section>
  );
};

export default Hero;