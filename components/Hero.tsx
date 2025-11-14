
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Sethupathi</span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-slate-400 mb-8">
          B.Tech IT Student & Aspiring Developer
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-12">
          I'm passionate about building beautiful and functional web applications. Currently studying at Velalar College of Engineering and Technology, I'm exploring the world of modern web development.
        </p>
        <div className="flex justify-center space-x-4">
          <a href="#projects" className="bg-purple-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-purple-700 transition-transform duration-300 hover:scale-105">
            View My Work
          </a>
          <a href="#contact" className="border-2 border-purple-400 text-purple-400 font-semibold py-3 px-8 rounded-full hover:bg-purple-400 hover:text-white transition-all duration-300 hover:scale-105">
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
