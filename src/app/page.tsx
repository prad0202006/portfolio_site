
import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import TechStack from '@/components/sections/TechStack';
import GithubStats from '@/components/sections/GithubStats';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <Navbar />
      <Hero />
      <Projects />
      <TechStack />
      <GithubStats />
      <Contact />
    </main>
  );
}
      