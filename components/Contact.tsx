
import React from 'react';
import { IconGithub, IconLinkedin, IconMail } from './icons/IconComponents';

const SectionWrapper: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <section id={id} className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        {title}
      </h2>
      {children}
    </section>
);


const Contact: React.FC = () => {
  return (
    <SectionWrapper id="contact" title="Get In Touch">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-lg text-slate-400 mb-8">
          I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        <a 
          href="mailto:sethupathi.btech@example.com"
          className="inline-block bg-purple-600 text-white font-semibold py-4 px-10 rounded-full text-lg hover:bg-purple-700 transition-transform duration-300 hover:scale-105 mb-12"
        >
          Say Hello
        </a>
        <div className="flex justify-center space-x-8">
          <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
            <IconGithub className="w-8 h-8" />
          </a>
          <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
            <IconLinkedin className="w-8 h-8" />
          </a>
          <a href="mailto:sethupathi.btech@example.com" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
            <IconMail className="w-8 h-8" />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
