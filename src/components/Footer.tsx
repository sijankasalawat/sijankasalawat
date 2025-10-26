import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export const Footer: React.FC = () => {
  const { isDark } = useThemeStore();
  const companyName = 'Company';
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com', icon: <Github className="w-5 h-5" /> },
    { name: 'Twitter', href: 'https://twitter.com', icon: <Twitter className="w-5 h-5" /> },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Email', href: 'mailto:hello@company.com', icon: <Mail className="w-5 h-5" /> },
  ];

  return (
    <footer className={`py-12 px-6 ${isDark ? 'bg-black text-white' : 'bg-zinc-900 text-white'}`}>
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="font-bold text-2xl mb-2">{companyName}</div>
            <div className={`text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-300'}`}>
              © {currentYear} {companyName}. All rights reserved.
            </div>
          </div>

          <div className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isDark 
                    ? 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-700'
                    : 'bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-600'
                }`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        
        {/* Additional footer decoration */}
        <motion.div
          className={`mt-12 pt-8 border-t text-center ${isDark ? 'border-zinc-800/50' : 'border-zinc-600/50'}`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.p 
            className={`text-sm transition-colors duration-300 ${
              isDark 
                ? 'text-zinc-500 hover:text-zinc-400'
                : 'text-zinc-300 hover:text-zinc-200'
            }`}
          >
            Built with ❤️ using modern web technologies
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};