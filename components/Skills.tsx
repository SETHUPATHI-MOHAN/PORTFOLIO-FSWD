import React from 'react';
import { IconReact, IconTypescript, IconNodejs, IconJavascript, IconHtml5, IconCss3, IconTailwind, IconPython, IconJava, IconGit } from './icons/IconComponents';

interface Skill {
  name: string;
  // Fix: Replaced `JSX.Element` with `React.ReactElement` to resolve the "Cannot find namespace 'JSX'" error.
  icon: React.ReactElement;
}

const skills: Skill[] = [
  { name: 'React', icon: <IconReact className="h-12 w-12" /> },
  { name: 'TypeScript', icon: <IconTypescript className="h-12 w-12" /> },
  { name: 'JavaScript', icon: <IconJavascript className="h-12 w-12" /> },
  { name: 'Node.js', icon: <IconNodejs className="h-12 w-12" /> },
  { name: 'HTML5', icon: <IconHtml5 className="h-12 w-12" /> },
  { name: 'CSS3', icon: <IconCss3 className="h-12 w-12" /> },
  { name: 'Tailwind CSS', icon: <IconTailwind className="h-12 w-12" /> },
  { name: 'Python', icon: <IconPython className="h-12 w-12" /> },
  { name: 'Java', icon: <IconJava className="h-12 w-12" /> },
  { name: 'Git', icon: <IconGit className="h-12 w-12" /> },
];

const SectionWrapper: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <section id={id} className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        {title}
      </h2>
      {children}
    </section>
);


const Skills: React.FC = () => {
  return (
    <SectionWrapper id="skills" title="My Skills">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {skills.map((skill) => (
          <div key={skill.name} className="flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-lg shadow-lg hover:bg-purple-900/40 transition-all duration-300 transform hover:-translate-y-2">
            <div className="text-purple-400 mb-4">{skill.icon}</div>
            <p className="text-white font-semibold">{skill.name}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skills;