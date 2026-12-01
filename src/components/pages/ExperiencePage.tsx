import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, Calendar, CheckCircle2, Trophy, ArrowRight } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from '../layout/PageHero';
import { experience, type ExperienceItem } from '../../data/profile';

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** "October 2025" → months since year 0, for computing durations. */
function toMonthIndex(label: string) {
  if (label.toLowerCase() === 'present') {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [m, y] = label.toLowerCase().split(' ');
  return Number(y) * 12 + MONTHS.indexOf(m);
}

function duration(start: string, end: string) {
  const months = toMonthIndex(end) - toMonthIndex(start) + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}

const ListBlock: React.FC<{ title: string; items: string[]; icon: React.ReactNode }> = ({ title, items, icon }) => {
  const { isDark } = useThemeStore();
  if (!items.length) return null;
  return (
    <div className="mt-5">
      <h4 className={`text-xs font-semibold tracking-[0.15em] uppercase mb-3 ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{title}</h4>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className={`flex gap-3 leading-relaxed ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
            <span className="mt-1 shrink-0 text-blue-600">{icon}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

const TimelineCard: React.FC<{ item: ExperienceItem; index: number }> = ({ item, index }) => {
  const { isDark } = useThemeStore();
  const isLeft = index % 2 === 0;

  return (
    <li className="relative grid lg:grid-cols-2 lg:gap-16">
      {/* Dot on the line */}
      <span
        aria-hidden
        className={`absolute left-4 lg:left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full ring-4 bg-blue-600 ${isDark ? 'ring-zinc-950' : 'ring-white'}`}
      />

      <motion.article
        className={`ml-12 lg:ml-0 ${isLeft ? 'lg:col-start-1' : 'lg:col-start-2'} group rounded-3xl border p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${isDark
          ? 'bg-zinc-900/70 border-zinc-800 hover:border-blue-600/50'
          : 'bg-white border-zinc-200 hover:border-blue-200'
          }`}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <span className={`inline-flex items-center gap-2 font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            <Calendar className="w-4 h-4" aria-hidden />
            <span><time>{item.start}</time> – <time>{item.end}</time></span>
          </span>
          <span className="rounded-full bg-blue-600/10 px-3 py-1 text-xs font-semibold text-blue-600">
            {duration(item.start, item.end)}
          </span>
        </div>

        <h3 className={`mt-4 text-2xl md:text-3xl font-brawler ${isDark ? 'text-white' : 'text-zinc-900'}`}>{item.role}</h3>
        <p className={`mt-2 flex items-center gap-2 text-lg font-medium ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
          <Briefcase className="w-5 h-5 text-blue-600" aria-hidden />
          {item.link ? (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 underline-offset-4 hover:underline">
              {item.company}
            </a>
          ) : item.company}
          {item.end === 'Present' && (
            <span className="ml-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-600">Current</span>
          )}
        </p>

        <ListBlock title="Responsibilities & contributions" items={item.responsibilities} icon={<CheckCircle2 className="w-4 h-4" />} />
        <ListBlock title="Achievements" items={item.achievements} icon={<Trophy className="w-4 h-4" />} />

        {item.technologies.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {item.technologies.map((t) => (
              <span
                key={t}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${isDark ? 'bg-zinc-800 text-zinc-300 group-hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-700 group-hover:bg-blue-50'}`}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </motion.article>
    </li>
  );
};

const ExperiencePage: React.FC = () => {
  const { isDark } = useThemeStore();
  usePageMeta(
    'Experience',
    'Work experience of Sijan Kasalawat: Project Manager at Riders Choice Nepal, Full-Stack Developer & Data Analyst at Little Puma, Full-Stack Developer at Green Mantis, and intern at Uranus Tech Nepal.'
  );

  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Where I've worked."
        description="My professional journey across full-stack development and data analytics."
      />

      <section className={`px-4 sm:px-6 py-16 md:py-24 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto max-w-6xl">
          <ol className="relative space-y-10 lg:space-y-16">
            <span
              aria-hidden
              className={`absolute left-4 lg:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 ${isDark ? 'bg-gradient-to-b from-blue-600 via-zinc-700 to-transparent' : 'bg-gradient-to-b from-blue-600 via-zinc-300 to-transparent'}`}
            />
            {experience.map((item, i) => (
              <TimelineCard key={item.company} item={item} index={i} />
            ))}
          </ol>

          <motion.div
            className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/skills" className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition-colors ${isDark ? 'border-zinc-700 hover:border-blue-500 hover:text-blue-400' : 'border-zinc-300 hover:border-blue-600 hover:text-blue-600'}`}>
              See my skills
            </Link>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
              Work with me <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default ExperiencePage;
