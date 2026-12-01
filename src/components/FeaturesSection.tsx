'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from "../components/ui/button";
import { useThemeStore } from '../store/themeStore'; 
import FireflyAnimation from './ui/FireflyAnimation';
import pranu from "../assets/images/pranu.png"
import kao from "../assets/images/kao.png"
import kritika from "../assets/images/kritika.png"
import dubai from "../assets/images/dubai.png"
import risingnepal from "../assets/images/risingnepal.png"
import green from "../assets/images/green.jpg"
import riderschoice from "../assets/images/riderschoice.png"

const projects = [
  {
    title: 'Riders Choice Nepal',
    description: 'E-commerce store for helmets, riding gear, bike parts and accessories in Nepal.',
    image: riderschoice,
    tags: ['E-commerce', 'Project Management'],
    category: 'website',
    link:"https://riderschoicenepal.com.np/"
  },
  {
    title: 'Pranu Collection',
    description: 'Pranu Collection is a women’s ethnic wear brand that celebrates the spirit of empowerment and independence. ',
    image: pranu,
    tags: ['React.js', 'Node.js', 'MongoDB'],
    category: 'web app',
    link:"https://pranucollection.com/"
  },
  {
    title: 'Kao Nepal',
    description: 'E-commerce website selling authentic taste of Himalayan single origin coffee',
    image: kao,
    tags: ['React', 'Node.js', 'mongodb'],
    category: 'web app',
    link:"https://kaonepal.com.np/"
  },
  {
    title: 'Kritika Internationals',
    description: 'Kritika International Trade, a respected contractor company, has a strong history of meeting the unique needs',
    image: kritika,
    tags: ['TypeScript', 'Next.js', 'Tailwind CSS'],
    category: 'website',
    link:"https://kritika-international.com.np/"
  },
  {
    title: 'H.R.H Investment',
    description: 'H.R.H Prince Salman Bin Faisal Al Saud Investment Company Website',
    image: dubai,
    tags: ['Tailwind CSS', 'React', 'Next.js'],
    category: 'website',
    link:"https://www.hrhsfsinvestment.com/"
  },
  {
    title: 'Rising Nepal Investment',
    description: 'Investment tracking and portfolio management system',
    image: risingnepal,
    tags: ['Next.js', 'Node.js', 'MongoDB' ],
    category: 'website',
    link:"https://www.risingnepalinvestment.com/"
  },
  {
    title: 'Green Mantis',
    description: 'ERP system for a construction company. find out more',
    image: green,
    tags: ['Next.js', 'Node.js', 'PostgreSQL'],
    category: 'web app',
    link:"https://greenmantis.com.np/"

  }
];

const categories = ['all', 'web app', 'website',"mobile"];

export function FeaturesSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { isDark } = useThemeStore();

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className={`py-16 md:py-24 relative overflow-hidden ${isDark
        ? 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/30'
        : 'bg-gradient-to-br from-blue-50/30 via-slate-50/20 to-blue-100/30'
        }`}>
          <FireflyAnimation/>
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-4xl md:text-6xl font-medium mb-4 font-brawler">My Latest Projects</h2>
            <p className="text-lg md:text-xl text-slate-600 mb-8">
              A selection of projects I'm proud to have worked on
            </p>

            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(category)}
                  className={activeCategory === category ? 'bg-slate-900 hover:bg-slate-900' : 'hover:bg-slate-400'}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={index}
                className={`group overflow-hidden ${isDark ? '' : 'bg-white'} hover:shadow-xl transition-all duration-300`}
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Always visible on touch screens (no hover); hover-reveal on mouse devices */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-3 p-4">
                    {/* <Button size="sm" variant="secondary" className="gap-2">
                      <Github className="h-4 w-4" />
                      Code
                    </Button> */}
                    <Button size="sm"  variant="secondary" className="gap-2 hover:bg-slate-600">
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className='flex gap-2 '>
                      <ExternalLink className="h-4 w-4" />
                      Live
                      </a>
                    </Button>
                  </div>
                </div>

                <div className={`p-5 md:p-6 ${isDark ? 'bg-gray-900' : 'bg-white'} `}>
                  <h3 className={`text-xl ${isDark ? 'text-gray-50' : 'text-slate-900'} font-bold mb-2 text-slate-900`}>{project.title}</h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className={` ${isDark ? '' : 'bg-slate-100 text-slate-700'}`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
        
    </section>
  );
}
