
import React from 'react';

type IconProps = {
  className?: string;
};

export const IconGithub: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <title>GitHub</title>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

export const IconLinkedin: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <title>LinkedIn</title>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const IconMail: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <title>Email</title>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

export const IconExternalLink: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <title>External Link</title>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
);

export const IconReact: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="currentColor">
    <title>React</title>
    <circle cx="0" cy="0" r="2.05" fill="currentColor"></circle>
    <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2"></ellipse>
        <ellipse rx="11" ry="4.2" transform="rotate(60)"></ellipse>
        <ellipse rx="11" ry="4.2" transform="rotate(120)"></ellipse>
    </g>
  </svg>
);

export const IconTypescript: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" className={className} fill="#3178c6">
    <title>TypeScript</title>
    <path d="M0 0h128v128H0z"/>
    <path d="M120.4 20.76H91.13V7.2H23.53v13.56h47.2v93.7h18.26v-93.7h31.41zM97.35 48.7c-4.82-3.8-11.4-5.69-19.74-5.69-15.15 0-26.6 6.89-26.6 20.3 0 12.87 9.87 18.61 24.36 18.61 6.55 0 12.3-1.2 16.59-3.46V61.12c-4.3 2.59-9.94 4.14-15.5 4.14-5.91 0-9.52-2.12-9.52-6.55 0-5.45 4.37-6.37 13.3-6.37h5.16v-2.31c0-4.06-1.78-6.13-5.52-6.13-3.6 0-6.13 1.12-8.32 2.67l-3.3-5.27c3.13-2.31 7.52-3.86 12.5-3.86 8.9 0 14.53 4.14 14.53 12.53v4.61z" fill="#fff"/>
  </svg>
);

export const IconNodejs: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className={className} fill="currentColor">
    <title>Node.js</title>
    <path d="M256 128c0 28.5-9.2 55-25.2 76.1-4.7 6.2-10.3 11.5-16.7 15.8-13.3 9-30 14.1-48.4 14.1-38.3 0-69.5-31.2-69.5-69.5 0-14.7 4.6-28.4 12.4-39.7 0 0-4.6-9.2-4.6-9.2-2.1 3.1-34.9 50-39 55-14.3 17.7-36.9 22.9-57.1 11.4C1.9 174.4 0 162.9 0 155.1c0-30.6 17.7-65.8 45.2-66.8 29.5-1 42.1 27.4 42.1 27.4s22.9-38 24.9-41.1C122.9 61.3 134.4 57 141.7 57c32.7 0 59.3 26.6 59.3 59.3 0 6.2-1 12.4-3.1 17.7-1 3.1-23.9 33.9-23.9 33.9s7.2-2.1 9.2-2.1c21.8 0 39.5-17.7 39.5-39.5 0-5.2-1-10.3-3.1-15.4-8.2-20.8-29.5-34.9-54-34.9-10.3 0-20.8 4.1-28.5 11.4-1.1 1-2.1 2.1-4.1 4.1-2.1 2.1-3.1 3.1-3.1 3.1s-1-2.1-1-2.1c-2.1-3.1-4.1-6.2-7.2-8.2-12.4-9.3-28.5-15.4-46.2-15.4C44.7 57 24.5 73.1 14.3 92.4 9.1 102.7 6.2 115.3 6.2 128c0 28.5 9.2 55 25.2 76.1 4.7 6.2 10.3 11.5 16.7 15.8 13.3 9 30 14.1 48.4 14.1 38.3 0 69.5-31.2 69.5-69.5 0-14.7-4.6-28.4-12.4-39.7 0 0 4.6-9.2 4.6-9.2 2.1 3.1 34.9 50 39 55 14.3 17.7 36.9 22.9 57.1 11.4 6.7-3.8 12.4-8.8 16.7-14.6 15.4-20.8 25.2-46.2 25.2-74z"/>
  </svg>
);

export const IconJavascript: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>JavaScript</title>
    <path d="M0 0h24v24H0V0z" fill="none"/><path d="M21.58 16.09l-1.09-7.66h-1.63l1.1 7.66h1.62zm-3.33-7.66h-1.63l-.71 3.23-.78-3.23h-1.62l1.58 5.8-1.59 5.8h1.62l.79-3.41.71 3.41h1.63l-1.59-5.8 1.59-5.8zM9.91 8.43h1.62V17.6h-1.62V8.43zm-2.48 5.67h1.63v3.5h-1.63v-3.5zm0-5.67h1.63v3.5h-1.63v-3.5zM22 2H2v20h20V2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"/>
  </svg>
);
export const IconHtml5: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>HTML5</title>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622-13.233.002.69 7.843h8.982l-.28 3.06-2.91.804-2.956-.81-.188-2.11h-2.61l.33 4.171L12 19.351l5.373-1.53L18.59 4.414H5.43z" />
  </svg>
);

export const IconCss3: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>CSS3</title>
    <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm16.113 5.438l-.229-2.592H5.438l.69 7.843h8.982l-.28 3.06-2.91.804-2.956-.81-.188-2.11h-2.61l.33 4.171L12 19.351l5.373-1.53.94-10.596-.227-2.787z" />
  </svg>
);

export const IconTailwind: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>Tailwind CSS</title>
    <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
  </svg>
);
export const IconPython: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>Python</title>
    <path d="M21.5,10.2c0.1-0.3,0.1-0.6-0.1-0.8s-0.5-0.4-0.8-0.2C20.4,9.3,20.2,9.5,20.2,9.8c-0.1,0.3-0.1,0.6,0.1,0.8 C20.4,10.8,20.7,10.9,21,10.9S21.4,10.5,21.5,10.2z M10.2,2.5c0.3-0.1,0.6-0.1,0.8,0.1s0.4,0.5,0.2,0.8C11,3.6,10.8,3.8,10.5,3.8 C10.2,3.9,9.9,3.9,9.7,3.7s-0.4-0.5-0.2-0.8C9.6,2.7,9.9,2.5,10.2,2.5z M12,24c6.6,0,12-5.4,12-12S18.6,0,12,0S0,5.4,0,12 S5.4,24,12,24z M17.2,12c0-2.3-1.4-3.5-3.5-3.5h-1.6v-2h4.5v-3h-7.5c-2.8,0-4.5,1.7-4.5,4.5v1.7c0,0.4,0,0.8,0.1,1.1h-1.6 c-0.6,0-1,0.4-1,1s0.4,1,1,1h1.5v1.5c0,2.8,1.7,4.5,4.5,4.5h2c0,0,0,0,0,0h1v2h-4.5v3h7.5c2.8,0,4.5-1.7,4.5-4.5V16h1.5 c0.6,0,1-0.4,1-1s-0.4-1-1-1H17.2z M13.8,17h-1.6c-1.4,0-2-0.6-2-2v-1.5h3.5c1.4,0,2.1,0.6,2.1,2.1v0.9C15.8,16.4,14.9,17,13.8,17z M12.2,8h1.6c1.4,0,2,0.6,2,2v1.5h-3.5c-1.4,0-2.1-0.6-2.1-2.1V8.5C10.2,8.6,11.1,8,12.2,8z" />
  </svg>
);
export const IconJava: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>Java</title>
    <path d="M12.63,19.34a2.53,2.53,0,0,0,2.13-.09,2,2,0,0,0,1.35-1.49c.63-2.3,1.6-4.9,2-5.91s.63-1.62.24-2.14a1.2,1.2,0,0,0-.56-.5,1.38,1.38,0,0,0-.81-.07,1.15,1.15,0,0,0-1,1.06,2.23,2.23,0,0,0,0,.64c.28,1.3.6,2.22-.38,3.31-.69.75-2.22.8-3.37.89a2.59,2.59,0,0,1-2-.66,2.4,2.4,0,0,1-.83-1.89c-.1-2.21-.19-4.59.39-6.38a1.91,1.91,0,0,1,1.36-1.4,2.48,2.48,0,0,1,2.13.09,2,2,0,0,1,1.35,1.49,5.78,5.78,0,0,1,.63,2.3c.05.58.11,1.17.17,1.75a1.2,1.2,0,0,0,.56.9,1,1,0,0,0,1.12-.17,1,1,0,0,0,.26-1.2,7.39,7.39,0,0,0-1.07-3c-1-2.2-2-4.11-2.4-4.52a2.82,2.82,0,0,0-1-.66,3.14,3.14,0,0,0-3.3,1.21c-2.24,3.49-2,7.44-.22,10.63a3.52,3.52,0,0,0,2.1,2.06,3.46,3.46,0,0,0,1.52.37Zm-1.52-5.75c1.47-.11,2.85-.22,3.58-1.08s.71-2,.17-2.91-1.65-1.35-3.34-1.35a1.45,1.45,0,0,0-1.22.6,1.44,1.44,0,0,0-.35,1.27,3.59,3.59,0,0,0-.07,1.24C9.92,12.28,10.2,13,11.11,13.59Z" />
    <path d="M11,19.34a2.53,2.53,0,0,0,2.13-.09,2,2,0,0,0,1.35-1.49c.28-1,.53-2,.71-2.88a1.2,1.2,0,0,0-.9-1.35,1.16,1.16,0,0,0-1.35.59c-1.43,2.54-3.1,3.8-5.32,4.08a2.5,2.5,0,0,1-2.26-1,2.23,2.23,0,0,1-.35-1.43c.31-2.52.35-5.1.42-7.38a3,3,0,0,1,1-1.92,2.48,2.48,0,0,1,2-.66,2.45,2.45,0,0,1,2.16,1,1.16,1.16,0,0,0,1.35-.59,1.2,1.2,0,0,0-.59-1.35,4.71,4.71,0,0,0-4-.83,5,5,0,0,0-3.77,2.22,14.63,14.63,0,0,0-1,8.1,4.52,4.52,0,0,0,1.17,3.14,4.24,4.24,0,0,0,3.37,1.46,4.3,4.3,0,0,0,1.52-.3A1.18,1.18,0,0,0,11,19.34Z" />
  </svg>
);

export const IconGit: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} fill="currentColor">
    <title>Git</title>
    <path d="M22.502 8.705l-5.207-5.207a3.755 3.755 0 00-5.309 0l-1.986 1.986 2.655 2.655 1.986-1.986a.751.751 0 011.06 0l2.552 2.552a.751.751 0 010 1.06l-6.756 6.756a.751.751 0 01-1.06 0l-2.655-2.655-4.242 4.242a3.755 3.755 0 005.309 5.309l6.756-6.756a3.755 3.755 0 000-5.309zm-16.899 1.988l4.242-4.242 2.655 2.655-4.242 4.242zM4.659 18.28l-3.204 3.204a.75.75 0 000 1.06.748.748 0 00.53.22h.001a.748.748 0 00.53-.22l3.204-3.204a.75.75 0 00-1.06-1.06z" />
  </svg>
);
