
import React from 'react';
import { IconGithub, IconExternalLink } from './icons/IconComponents';

interface Project {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl?: string;
  repoUrl?: string;
}

const projects: Project[] = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce website with product listings, a shopping cart, and a checkout process. Built with React and a mock API.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "https://picsum.photos/seed/project1/600/400",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Task Management App",
    description: "A Kanban-style task management application that allows users to create, organize, and track their tasks through different stages.",
    tags: ["React", "State Management", "Local Storage"],
    imageUrl: "https://picsum.photos/seed/project2/600/400",
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Portfolio Website",
    description: "My personal portfolio website (the one you're on right now!) to showcase my skills and projects to the world.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    imageUrl: "https://picsum.photos/seed/project3/600/400",
    liveUrl: "#",
    repoUrl: "#",
  },
];

const SectionWrapper: React.FC<{ id: string; title: string; children: React.ReactNode }> = ({ id, title, children }) => (
    <section id={id} className="py-20">
      <h2 className="text-4xl font-bold text-center text-white mb-12">
        {title}
      </h2>
      {children}
    </section>
);

const ProjectCard: React.FC<Project> = ({ title, description, tags, imageUrl, liveUrl, repoUrl }) => {
  return (
    <div className="bg-slate-800/50 rounded-lg overflow-hidden shadow-lg group transform transition-transform duration-300 hover:-translate-y-2">
      <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span key={tag} className="bg-purple-900/50 text-purple-300 text-sm font-semibold px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex space-x-4">
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
              <IconGithub className="w-6 h-6" />
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-400 transition-colors duration-300">
              <IconExternalLink className="w-6 h-6" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  return (
    <SectionWrapper id="projects" title="My Projects">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Projects;
