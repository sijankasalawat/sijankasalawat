import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';
import { contact, navLinks } from '../data/profile';

export const Footer: React.FC = () => {
  const { isDark } = useThemeStore();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: 'GitHub', href: contact.github, icon: <Github className="w-5 h-5" /> },
    { name: 'X (Twitter)', href: 'https://x.com/kasalawat_sijan', icon: <Twitter className="w-5 h-5" /> },
    { name: 'LinkedIn', href: contact.linkedin, icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Email', href: `mailto:${contact.email}`, icon: <Mail className="w-5 h-5" /> },
  ];

  return (
    <footer className={`py-10 md:py-12 px-4 sm:px-6 ${isDark ? 'bg-black text-white' : 'bg-zinc-900 text-white'}`}>
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <Link to="/" className="font-bold text-2xl mb-2 inline-block">{contact.name}</Link>
            <div className={`text-md ${isDark ? 'text-zinc-400' : 'text-zinc-300'}`}>
              © {currentYear} {contact.name}. All rights reserved.
            </div>
            <a
              href={contact.cv}
              download="Sijan-Kasalawat-CV.pdf"
              className={`text-md underline underline-offset-4 transition-colors hover:text-blue-400 ${isDark ? 'text-zinc-400' : 'text-zinc-300'}`}
            >
              Download My CV
            </a>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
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

        <nav aria-label="Footer" className="mt-8 pt-6 border-t border-zinc-800">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-zinc-400">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};
