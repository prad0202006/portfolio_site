'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { useState } from 'react';

const socialLinks = [
  { name: 'GitHub', icon: Github, url: 'https://github.com/prad0202006' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/pradyumna-sharma-5a21a828a/' },
  { name: 'Email', icon: Mail, url: 'mailto:pradumnasharma0202006@gmail.com' },
];

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        // In a real app, you'd send this data to a backend or email service.
        console.log('Form data submitted:', formData);
        
        // Simulate network request
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => setIsSubmitted(false), 5000);
    };

  return (
    <section id="contact" className="py-20 w-full">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Signal / Contact</h2>
        <p className="text-center text-gray-400 mb-12">Send a signal or connect with me through other channels.</p>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-white">Get In Touch</h3>
            <p className="text-gray-400 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team. Feel free to reach out.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-cyber-cyan transition-colors duration-300"
                >
                  <social.icon size={28} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-8">
              <div className="flex items-center mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-auto"></div>
              </div>
              {isSubmitted ? (
                  <div className="text-center text-emerald-green">
                      <h3 className="text-xl font-bold">Message Sent!</h3>
                      <p>Thanks for reaching out. I'll get back to you soon.</p>
                  </div>
              ) : (
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label htmlFor="name" className="block text-gray-400 text-sm font-bold mb-2">
                            Name
                        </label>
                        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-transparent border-b-2 border-white/20 focus:border-cyber-cyan outline-none text-white p-2 transition-colors"/>
                    </div>
                    <div className="mb-4">
                        <label htmlFor="email" className="block text-gray-400 text-sm font-bold mb-2">
                            Email
                        </label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="w-full bg-transparent border-b-2 border-white/20 focus:border-cyber-cyan outline-none text-white p-2 transition-colors"/>
                    </div>
                    <div className="mb-6">
                        <label htmlFor="message" className="block text-gray-400 text-sm font-bold mb-2">
                            Message
                        </label>
                        <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={4} className="w-full bg-transparent border-b-2 border-white/20 focus:border-cyber-cyan outline-none text-white p-2 transition-colors"></textarea>
                    </div>
                    <div className="flex justify-end">
                        <motion.button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center px-6 py-3 bg-cyber-cyan text-white font-semibold rounded-full transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                            {!isSubmitting && <Send className="ml-2 h-5 w-5" />}
                        </motion.button>
                    </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
