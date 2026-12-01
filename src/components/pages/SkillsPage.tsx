import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { IconType } from 'react-icons';
import {
  SiPython, SiR, SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiMongodb, SiTableau,
  SiGit, SiGithub, SiAmazonwebservices, SiApacheairflow, SiWordpress, SiFigma, SiCanva, SiTrello,
} from 'react-icons/si';
import {
  Code2, Database, Layers, BarChart3, FileSpreadsheet, RefreshCw, Users, ArrowRight,
  Terminal, Boxes, HardDrive, LineChart, Wrench, Palette, Workflow, type LucideIcon,
} from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from '../layout/PageHero';
import { skillCategories } from '../../data/profile';

type SkillIcon = { icon: IconType | LucideIcon; color: string };

// Brand colour is revealed on hover; icons fall back to generic ones where no brand icon exists.
const skillIcons: Record<string, SkillIcon> = {
  'Python': { icon: SiPython, color: '#3776AB' },
  'R': { icon: SiR, color: '#276DC3' },
  'SQL': { icon: Database, color: '#0EA5E9' },
  'React': { icon: SiReact, color: '#61DAFB' },
  'Next.js': { icon: SiNextdotjs, color: '#71717a' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { icon: SiExpress, color: '#71717a' },
  'MERN Stack': { icon: Layers, color: '#47A248' },
  'MongoDB': { icon: SiMongodb, color: '#47A248' },
  'Power BI': { icon: BarChart3, color: '#F2C811' },
  'Tableau': { icon: SiTableau, color: '#E97627' },
  'Excel': { icon: FileSpreadsheet, color: '#217346' },
  'Tableau Prep': { icon: SiTableau, color: '#1F457E' },
  'Git': { icon: SiGit, color: '#F05032' },
  'GitHub': { icon: SiGithub, color: '#71717a' },
  'VS Code': { icon: Code2, color: '#007ACC' },
  'AWS': { icon: SiAmazonwebservices, color: '#FF9900' },
  'Airflow': { icon: SiApacheairflow, color: '#017CEE' },
  'WordPress': { icon: SiWordpress, color: '#21759B' },
  'Figma': { icon: SiFigma, color: '#F24E1E' },
  'Canva': { icon: SiCanva, color: '#00C4CC' },
  'Agile': { icon: RefreshCw, color: '#2563eb' },
  'Scrum': { icon: Users, color: '#2563eb' },
  'Trello': { icon: SiTrello, color: '#0052CC' },
};

const categoryIcons: Record<string, LucideIcon> = {
  programming: Terminal,
  frameworks: Boxes,
  database: HardDrive,
  analytics: LineChart,
  tools: Wrench,
  design: Palette,
  methodologies: Workflow,
};

const SkillChip: React.FC<{ name: string }> = ({ name }) => {
  const { isDark } = useThemeStore();
  const [hovered, setHovered] = useState(false);
  const entry = skillIcons[name] ?? { icon: Code2, color: '#2563eb' };
  const Icon = entry.icon;

  return (
    <motion.li
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border p-4 text-center transition-colors ${isDark
        ? 'border-zinc-800 bg-zinc-900 hover:border-zinc-600'
        : 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-white'
        }`}
    >
      <Icon
        aria-hidden
        className="w-8 h-8 transition-colors duration-300"
        style={{ color: hovered ? entry.color : isDark ? '#a1a1aa' : '#52525b' }}
      />
      <span className={`text-sm font-medium ${isDark ? 'text-zinc-200' : 'text-zinc-800'}`}>{name}</span>
    </motion.li>
  );
};

const SkillsPage: React.FC = () => {
  const { isDark } = useThemeStore();
  const [active, setActive] = useState<string>('all');
  usePageMeta(
    'Skills',
    'Skills of Sijan Kasalawat: Python, R, SQL, React, Next.js, Node.js, Express.js, MongoDB, Power BI, Tableau, Excel, Git, AWS, Airflow, Figma and Agile/Scrum.'
  );

  const visible = active === 'all' ? skillCategories : skillCategories.filter((c) => c.id === active);
  const total = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="My toolkit."
        description={`${total} technologies across development, data and design — the tools I use to build products and turn data into decisions.`}
      />

      <section className={`px-4 sm:px-6 py-16 md:py-24 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto">
          {/* Category filter */}
          <div role="tablist" aria-label="Skill categories" className="flex flex-wrap justify-center gap-2 mb-12">
            {[{ id: 'all', title: 'All' }, ...skillCategories].map((c) => {
              const selected = active === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(c.id)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${selected
                    ? 'text-white'
                    : isDark ? 'text-zinc-400 hover:text-white bg-zinc-900' : 'text-zinc-600 hover:text-zinc-900 bg-zinc-100'
                    }`}
                >
                  {selected && (
                    <motion.span layoutId="skill-tab" className={`absolute inset-0 rounded-full ${isDark ? 'bg-blue-600' : 'bg-zinc-900'}`} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                  )}
                  <span className="relative">{c.title}</span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((cat, i) => {
                const CatIcon = categoryIcons[cat.id] ?? Code2;
                return (
                  <motion.article
                    key={cat.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                    className={`rounded-3xl border p-6 md:p-8 ${isDark ? 'bg-zinc-900/50 border-zinc-800' : 'bg-white border-zinc-200 shadow-sm'}`}
                  >
                    <div className="flex items-start gap-4">
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${isDark ? 'bg-blue-600/15 text-blue-400' : 'bg-blue-50 text-blue-600'}`}>
                        <CatIcon className="w-6 h-6" aria-hidden />
                      </span>
                      <div>
                        <h2 className={`text-2xl font-brawler ${isDark ? 'text-white' : 'text-zinc-900'}`}>{cat.title}</h2>
                        <p className={`mt-1 text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{cat.description}</p>
                      </div>
                    </div>
                    <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {cat.skills.map((s) => <SkillChip key={s} name={s} />)}
                    </ul>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="mt-16 text-center">
            <Link to="/analytics" className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
              See my data analytics work <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default SkillsPage;
