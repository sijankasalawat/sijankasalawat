import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Github } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export const CTASection: React.FC = () => {
  const { isDark } = useThemeStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6" />,
      label: 'Email',
      value: 'sijankasalawat333@gmail.com',
      href: 'mailto:hello@portfolio.com',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      label: 'Phone',
      value: '+977 9840208294',
      href: 'tel:+15551234567',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      label: 'Location',
      value: 'kathmandu, Nepal',
      href: 'https://www.google.com/maps/place/khauma+bhaktapur/data=!4m2!3m1!1s0x39eb1aa55fd2e3b1:0x9bbf0ab9a9b11e03?sa=X&ved=1t:242&ictx=111',
    },
  ];

  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Twitter className="w-5 h-5" />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com', label: 'GitHub' },
  ];

  return (
    <section
      id="contact"
      ref={containerRef}
      className={`py-24 px-6 relative overflow-hidden ${
        isDark 
          ? 'bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950'
          : 'bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900'
      }`}
    >
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-zinc-700 rounded-full blur-3xl opacity-20"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-5xl md:text-6xl font-medium font-brawler text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let's Work Together
          </motion.h2>

          <motion.p
            className="text-xl text-zinc-300 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Have a project in mind? I'd love to hear about it. Drop me a message and let's create something amazing.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            className={`rounded-3xl p-8 md:p-10 shadow-2xl ${
              isDark ? 'bg-zinc-900 border border-zinc-800' : 'bg-white'
            }`}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <h3 className={`text-3xl font-bold mb-8 ${isDark ? 'text-white' : 'text-zinc-900'}`}>Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                    isDark 
                      ? 'bg-zinc-800 border-zinc-700 text-white focus:ring-blue-500'
                      : 'bg-white border-zinc-200 text-zinc-900 focus:ring-zinc-900 focus:border-transparent'
                  }`}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                    isDark 
                      ? 'bg-zinc-800 border-zinc-700 text-white focus:ring-blue-500'
                      : 'bg-white border-zinc-200 text-zinc-900 focus:ring-zinc-900 focus:border-transparent'
                  }`}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-2 ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  Your Message
                </label>
                <textarea
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className={`w-full px-4 py-4 border-2 rounded-xl focus:outline-none focus:ring-2 resize-none transition-all ${
                    isDark 
                      ? 'bg-zinc-800 border-zinc-700 text-white focus:ring-blue-500'
                      : 'bg-white border-zinc-200 text-zinc-900 focus:ring-zinc-900 focus:border-transparent'
                  }`}
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                className={`group w-full text-white py-4 px-6 rounded-xl font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-lg ${
                  isDark 
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-zinc-900 hover:bg-zinc-800'
                }`}
                whileHover={{ y: -2 }}
              >
                <span>Send Message</span>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className={`group flex items-center gap-6 p-6 backdrop-blur-sm rounded-2xl border hover:scale-105 transition-all duration-300 cursor-pointer ${
                    isDark 
                      ? 'bg-zinc-900/50 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700'
                      : 'bg-zinc-800/50 border-zinc-700 hover:bg-zinc-700/50 hover:border-zinc-600'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  whileHover={{ x: 5 }}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg ${
                    isDark 
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-zinc-900'
                  }`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-zinc-400">{item.label}</div>
                    <div className="text-lg text-white font-semibold group-hover:text-zinc-100 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <motion.div
              className="pt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1.0 }}
            >
              <h4 className="text-white text-lg font-semibold mb-4">Connect with me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 flex items-center justify-center border rounded-xl hover:scale-110 transition-all duration-200 cursor-pointer ${
                      isDark 
                        ? 'bg-zinc-900 border-zinc-800 text-white hover:bg-blue-600 hover:border-blue-600'
                        : 'bg-zinc-800 border-zinc-700 text-white hover:bg-white hover:text-zinc-900'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 1.1 + index * 0.1 }}
                    whileHover={{ y: -3 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability Badge */}
            <motion.div
              className="inline-flex items-center gap-3 px-6 py-4 bg-green-500/10 border border-green-500/20 rounded-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 font-medium">Available for freelance work</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
