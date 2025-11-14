
import React from 'react';

const SectionWrapper: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <section id={id} className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        {title}
      </h2>
      {children}
    </section>
);


const About: React.FC = () => {
  return (
    <SectionWrapper id="about" title="About Me">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/3">
          <img 
            src="https://picsum.photos/400/400" 
            alt="Sethupathi" 
            className="rounded-full shadow-lg border-4 border-purple-500/50" 
          />
        </div>
        <div className="md:w-2/3 text-lg text-slate-400 space-y-4">
          <p>
            Hello! I'm Sethupathi, a dedicated Information Technology student at Velalar College of Engineering and Technology. My journey into the world of tech began with a fascination for how software can solve real-world problems.
          </p>
          <p>
            I thrive on learning new technologies and am currently focused on mastering front-end development with React and TypeScript, while also exploring back-end technologies. I enjoy turning complex problems into simple, beautiful, and intuitive designs.
          </p>
          <p>
            When I'm not coding, you can find me exploring new tech articles, contributing to open-source projects, or enjoying a good book. I am eager to apply my skills and passion to a challenging role in the software industry.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
