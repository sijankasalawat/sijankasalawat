'use client';

import { Briefcase, Calendar } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useThemeStore } from '../store/themeStore';

const experiences = [
  {
    title: 'Project Manager',
    company: 'Riders Choice Nepal',
    period: 'Jun 2026 - Present',
    description: 'Managing various projects, including the Riders Choice Nepal e-commerce platform (riderschoicenepal.com.np).',
    technologies: [] as string[]
  },
  {
    title: 'Full Stack Developer',
    company: 'Pranu Collection, Kao Nepal ',
    period: 'Feb 2024 - Present',
    description: 'Freelance work, Leading development of enterprise-scale applications, mentoring junior developers, and implementing best practices across the organization.',
    technologies: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'AWS', 'Sql', 'Git','tailwindcss']
  },
  {
    title: 'Frontend Developer',
    company: 'Uranus Tech Nepal Pvt Ltd',
    period: 'Jun 2023 - Dec 2023',
    description: 'Built and maintained multiple client-facing applications, collaborated with design teams, and optimized application performance.',
    technologies: ['React', 'Blazor', 'Sql', 'MongoDB', 'Dotnet', 'Git','bootstrap']
  },

];

export function Experience() {
    const { isDark } = useThemeStore();
  
  return (
    <section id="experience" className={`py-16 md:py-24 ${isDark ? 'bg-zinc-900' : 'bg-slate-50'}`}>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-4xl md:text-6xl font-medium font-brawler mb-4">Experience</h2>
            <p className="text-lg md:text-xl text-slate-600">
              My professional journey and career highlights
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-300 hidden md:block"></div>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  <div className="absolute left-8 -translate-x-1/2 w-4 h-4 bg-slate-900 rounded-full hidden md:block"></div>

                  <Card className={`md:ml-20 p-5 md:p-6 hover:shadow-lg transition-shadow ${isDark ? 'bg-zinc-800 border-zinc-700' : ' border-slate-200'}`}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 gap-2">
                      <div>
                        <h3 className={`text-xl md:text-2xl font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>{exp.title}</h3>
                        <div className="flex items-center gap-2 text-slate-600 mt-1">
                          <Briefcase className="h-4 w-4" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm font-medium">{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-slate-700 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="bg-slate-100 text-slate-700 hover:bg-slate-200">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
