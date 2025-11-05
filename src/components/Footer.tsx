import React from 'react';
import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export const Footer: React.FC = () => {
  const { isDark } = useThemeStore();
  const companyName = 'Sijan Kasalawat';
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/sijankasalawat', icon: <Github className="w-5 h-5" /> },
    { name: 'Twitter', href: 'https://x.com/kasalawat_sijan', icon: <Twitter className="w-5 h-5" /> },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/sijan-kasalawat-617817221/', icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Email', href: 'mailto:sijankasalawat333@gmailcom', icon: <Mail className="w-5 h-5" /> },
  ];

  return (
    <footer className={`py-12 px-6 ${isDark ? 'bg-black text-white' : 'bg-zinc-900 text-white'}`}>
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="font-bold text-2xl mb-2">{companyName}</div>
            <div className={`text-md ${isDark ? 'text-zinc-400' : 'text-zinc-300'}`}>
              © {currentYear} {companyName}. All rights reserved.
            </div>
            <div  className={`text-md underline ${isDark ? 'text-zinc-400' : 'text-zinc-300'}`}>
              Download My CV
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
        
      
      </div>
    </footer>
  );
};