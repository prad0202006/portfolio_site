'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Octokit } from '@octokit/rest';
import { Star, GitFork, ExternalLink } from 'lucide-react';

const GITHUB_USERNAME = 'prad0202006';

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
}

const ProjectCard = ({ repo }: { repo: Repo }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.3 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden group relative"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{repo.name}</h3>
        <p className="text-gray-400 text-sm mb-4 h-20 overflow-hidden">{repo.description || 'No description available.'}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {repo.language && <span className="px-2 py-1 bg-cyber-cyan/20 text-cyber-cyan text-xs rounded-full">{repo.language}</span>}
          {repo.topics.slice(0, 2).map(topic => <span key={topic} className="px-2 py-1 bg-emerald-green/20 text-emerald-green text-xs rounded-full">{topic}</span>)}
        </div>
        <div className="flex items-center justify-between text-gray-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Star size={16} /> {repo.stargazers_count}</span>
            <span className="flex items-center gap-1"><GitFork size={16} /> {repo.forks_count}</span>
          </div>
          <div className="flex items-center gap-2">
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors"><Github size={20}/></a>
            {repo.homepage && <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="hover:text-cyber-cyan transition-colors"><ExternalLink size={20}/></a>}
          </div>
        </div>
      </div>
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyber-cyan rounded-lg transition-all duration-300 pointer-events-none" />
    </motion.div>
  );
};

export default function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [filteredRepos, setFilteredRepos] = useState<Repo[]>([]);
  const [languages, setLanguages] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const octokit = new Octokit();
    async function fetchGithubRepos() {
      try {
        const { data } = await octokit.repos.listForUser({
          username: GITHUB_USERNAME,
          sort: 'updated',
          direction: 'desc',
          per_page: 20,
        });
        
        const sortedRepos = data
          .filter(repo => !repo.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 9);
          
        setRepos(sortedRepos as Repo[]);
        setFilteredRepos(sortedRepos as Repo[]);

        const repoLanguages = Array.from(new Set(sortedRepos.map(repo => repo.language).filter(Boolean) as string[]));
        setLanguages(['All', ...repoLanguages]);

      } catch (error) {
        console.error('Failed to fetch GitHub repos:', error);
      }
    }
    fetchGithubRepos();
  }, []);

  useEffect(() => {
    if (activeFilter === 'All') {
      setFilteredRepos(repos);
    } else {
      setFilteredRepos(repos.filter(repo => repo.language === activeFilter));
    }
  }, [activeFilter, repos]);

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Featured Projects</h2>
        <p className="text-center text-gray-400 mb-8">Here are some of my top projects on GitHub.</p>
        
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => setActiveFilter(lang)}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${
                activeFilter === lang ? 'bg-cyber-cyan text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {lang}
            </button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRepos.map(repo => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
