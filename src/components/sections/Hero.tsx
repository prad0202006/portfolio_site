'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Octokit } from '@octokit/rest';
import { ArrowRight, Github } from 'lucide-react';

const GITHUB_USERNAME = 'prad0202006';

export default function Hero() {
  const [bio, setBio] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    const octokit = new Octokit();
    async function fetchGithubData() {
      try {
        const { data } = await octokit.users.getByUsername({
          username: GITHUB_USERNAME,
        });
        setBio(data.bio || 'A passionate developer exploring the world of code.');
        setAvatarUrl(data.avatar_url);
      } catch (error) {
        console.error('Failed to fetch GitHub data:', error);
        setBio('A passionate developer exploring the world of code.');
      }
    }
    fetchGithubData();
  }, []);

  const name = "Pradyumna";
  const animatedName = name.split("").map((char, index) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="inline-block"
    >
      {char}
    </motion.span>
  ));

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-obsidian-black bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      <div className="absolute inset-0 bg-[url(/grid.svg)] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        {avatarUrl && (
          <motion.img
            src={avatarUrl}
            alt="Avatar"
            className="w-32 h-32 rounded-full mb-8 border-4 border-cyber-cyan shadow-lg"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          />
        )}
        <motion.h1 
          className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 bg-opacity-50"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hi, I'm {animatedName}
        </motion.h1>
        <motion.p 
          className="mt-4 text-lg md:text-xl text-neutral-300 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {bio}
        </motion.p>
        <motion.div 
          className="mt-8 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center px-6 py-3 text-white bg-cyber-cyan rounded-full font-semibold transition-transform transform hover:scale-105"
          >
            Explore Projects <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center px-6 py-3 text-white bg-transparent border border-white/20 rounded-full font-semibold transition-all hover:bg-white/10 hover:border-white/50"
          >
            <Github className="mr-2 h-5 w-5" />
            GitHub Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
}
