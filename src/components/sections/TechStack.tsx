'use client';

import { motion } from 'framer-motion';
import { Code, Wind, Database, GitBranch, Docker, ArrowRight } from 'lucide-react';
import React from 'react';

const technologies = [
  { name: 'JavaScript', icon: <Code /> },
  { name: 'TypeScript', icon: <Code /> },
  { name: 'React', icon: <Code /> },
  { name: 'Next.js', icon: <Code /> },
  { name: 'Node.js', icon: <Code /> },
  { name: 'Tailwind CSS', icon: <Wind /> },
  { name: 'Python', icon: <Code /> },
  { name: 'FastAPI', icon: <Code /> },
  { name: 'Git', icon: <GitBranch /> },
  { name: 'Docker', icon: <Docker /> },
  { name: 'MongoDB', icon: <Database /> },
  { name: 'PostgreSQL', icon: <Database /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
    },
  }),
};

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-20 relative">
        <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-500 to-teal-500 transform scale-[0.80] bg-red-500 rounded-full blur-3xl" />
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4 text-white">Tech Stack / Nano Matrix</h2>
        <p className="text-center text-gray-400 mb-12">A matrix of technologies I work with.</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative cursor-pointer"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-green to-cyber-cyan rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
              <div className="relative p-6 bg-obsidian-black rounded-lg leading-none flex items-center justify-center h-full">
                <div className="flex flex-col items-center gap-2">
                  <div className="text-cyber-cyan group-hover:text-emerald-green transition-colors">{React.cloneElement(tech.icon, { size: 32 })}</div>
                  <span className="text-white text-sm font-medium">{tech.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
