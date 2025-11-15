// src/data/myPortfolio.ts
import { Portfolio } from '../state/slices/portfolioSlice';

export const MY_PORTFOLIO: Portfolio = {
  user: {
    firstName: 'Vivek',
    lastName: 'Kalal',
    email: 'vivekkalal20@gmail.com'
  },
  slug: 'vivekkalal',               // <-- your own slug (optional)
  yearsExperience: 1,
  designation: 'Full Stack Developer',
  about: 'Passionate builder of web apps. Love React, Node.js, and clean code.',
  toolsTechnologies: ['React', 'Node.js', 'MongoDB', 'TailwindCSS'],
  projects: [
    {
      _id: '1',
      title: 'Portfolio Builder',
      link: 'https://github.com/yourname/portfolio-builder',
      thumbnail: 'https://res.cloudinary.com/demo/image/upload/v123/your-thumbnail.jpg',
      technologies: ['React', 'Redux Toolkit', 'Express'],
    },
    {
      _id: '2',
      title: 'Task Manager',
      link: 'https://task-manager.example.com',
      thumbnail: 'https://res.cloudinary.com/demo/image/upload/v123/task-thumb.jpg',
      technologies: ['Vue', 'Firebase'],
    },
  ],
  socials: {
    github: 'https://github.com/yourname',
    linkedin: 'https://linkedin.com/in/yourname',
  },
  _id: 'my-id',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  __v: 0,
};