'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const GITHUB_USERNAME = 'prad0202006';

export default function GithubStats() {
  const theme = {
    title_color: '00c2ff',
    text_color: 'ffffff',
    icon_color: '00c2ff',
    bg_color: '0a0f1d',
    hide_border: true,
  };

  const themeQuery = new URLSearchParams(theme).toString();

  return (
    <section id="github-stats" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Activity / GitHub Stats</h2>
        
        <motion.div 
          className="grid gap-8 md:grid-cols-2"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
            <Image 
              src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&${themeQuery}`}
              alt="GitHub Stats"
              width={500}
              height={200}
              layout="responsive"
              className="w-full"
            />
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
            <Image 
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&${themeQuery}`}
              alt="Top Languages"
              width={500}
              height={200}
              layout="responsive"
              className="w-full"
            />
          </div>
        </motion.div>
        
        <motion.div 
          className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Image 
            src={`https://ghchart.rshah.org/${theme.title_color}/${GITHUB_USERNAME}`}
            alt="GitHub Contribution Graph"
            width={1000}
            height={200}
            layout="responsive"
            className="w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
