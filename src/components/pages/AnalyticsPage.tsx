import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SiTableau, SiPython } from 'react-icons/si';
import { BarChart3, Database, FileBarChart, TrendingUp, ExternalLink, Maximize2, ArrowRight, Loader2, MousePointerClick } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero, SectionTitle } from '../layout/PageHero';
import {
  analyticsCapabilities, contact, tableauVizzes, tableauThumb, tableauEmbed, tableauPage,
  type AnalyticsCapability, type TableauViz,
} from '../../data/profile';

const capabilityIcons: Record<AnalyticsCapability['icon'], React.ComponentType<{ className?: string }>> = {
  powerbi: BarChart3,
  tableau: SiTableau,
  sql: Database,
  python: SiPython,
  bi: FileBarChart,
  business: TrendingUp,
};

// Business-focused dashboards shown first in the live explorer
const FEATURED = tableauVizzes.slice(0, 6);

const AnalyticsPage: React.FC = () => {
  const { isDark } = useThemeStore();
  usePageMeta(
    'Data Analytics',
    'Data analytics work by Sijan Kasalawat: Tableau visualizations, Power BI dashboards, SQL and Python analysis, and sales, customer and product performance analysis.'
  );

  const [selected, setSelected] = useState<TableauViz>(FEATURED[0]);
  const [loading, setLoading] = useState(true);
  const [tag, setTag] = useState('All');
  const explorerRef = useRef<HTMLDivElement>(null);

  const tags = useMemo(() => ['All', ...Array.from(new Set(tableauVizzes.flatMap((v) => v.tags)))], []);
  const gallery = tag === 'All' ? tableauVizzes : tableauVizzes.filter((v) => v.tags.includes(tag));

  const open = (viz: TableauViz, scroll = false) => {
    if (viz.workbook !== selected.workbook) {
      setLoading(true);
      setSelected(viz);
    }
    if (scroll) explorerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const card = isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-white border-zinc-200';
  const muted = isDark ? 'text-zinc-400' : 'text-zinc-600';

  return (
    <>
      <PageHero
        eyebrow="Data Analytics"
        title="Turning data into decisions."
        description="Dashboards, visual analysis and reporting — from sales trends and customer behaviour to product performance."
      >
        <motion.div
          className="mt-10 flex flex-wrap items-center gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <a
            href={contact.tableau}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors"
          >
            <SiTableau className="w-4 h-4" aria-hidden /> Tableau Public profile
            <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
          <span className={`text-sm ${muted}`}>
            <strong className={isDark ? 'text-white' : 'text-zinc-900'}>{tableauVizzes.length}</strong> published visualizations
          </span>
        </motion.div>
      </PageHero>

      {/* Capabilities */}
      <section className={`px-4 sm:px-6 py-16 md:py-24 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto">
          <SectionTitle title="What I do with data" description="End-to-end analysis — from querying and cleaning to dashboards stakeholders actually use." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {analyticsCapabilities.map((c, i) => {
              const Icon = capabilityIcons[c.icon];
              return (
                <motion.article
                  key={c.title}
                  className={`group rounded-3xl border p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card} ${isDark ? 'hover:border-blue-600/50' : 'hover:border-blue-200'}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                >
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${isDark ? 'bg-blue-600/15 text-blue-400 group-hover:bg-blue-600 group-hover:text-white' : 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'}`}>
                    <Icon className="w-6 h-6" />
                  </span>
                  <h3 className={`mt-5 text-xl font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>{c.title}</h3>
                  <p className={`mt-2 leading-relaxed ${muted}`}>{c.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live explorer */}
      <section className={`px-4 sm:px-6 py-16 md:py-24 scroll-mt-20 ${isDark ? 'bg-zinc-900' : 'bg-slate-50'}`} ref={explorerRef} id="explorer">
        <div className="container mx-auto">
          <SectionTitle title="Interactive dashboards" description="Live Tableau Public embeds — hover, filter and explore them right here." />

          <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
            <div role="tablist" aria-label="Dashboards" className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
              {FEATURED.map((v) => {
                const active = v.workbook === selected.workbook;
                return (
                  <button
                    key={v.workbook}
                    role="tab"
                    aria-selected={active}
                    onClick={() => open(v)}
                    className={`shrink-0 text-left rounded-2xl border px-4 py-3 transition-all ${active
                      ? 'border-blue-600 bg-blue-600 text-white shadow-lg'
                      : isDark ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600' : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                      }`}
                  >
                    <span className="block font-semibold whitespace-nowrap lg:whitespace-normal">{v.title}</span>
                    <span className={`text-xs ${active ? 'text-blue-100' : isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{v.tags.join(' · ')}</span>
                  </button>
                );
              })}
            </div>

            <div className={`relative overflow-hidden rounded-3xl border ${card}`}>
              <div className={`flex items-center justify-between gap-3 border-b px-4 py-3 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`}>
                <span className={`font-semibold truncate ${isDark ? 'text-white' : 'text-zinc-900'}`}>{selected.title}</span>
                <a
                  href={tableauPage(selected)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-medium ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
                >
                  <Maximize2 className="w-4 h-4" aria-hidden /> Open full view
                </a>
              </div>
              <div className="relative h-[480px] md:h-[640px]">
                <AnimatePresence>
                  {loading && (
                    <motion.div
                      className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 ${isDark ? 'bg-zinc-900' : 'bg-white'}`}
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <img src={tableauThumb(selected)} referrerPolicy="no-referrer" alt="" className="absolute inset-0 h-full w-full object-contain opacity-30 blur-sm" />
                      <Loader2 className="relative w-8 h-8 animate-spin text-blue-600" aria-hidden />
                      <span className={`relative text-sm ${muted}`}>Loading dashboard…</span>
                    </motion.div>
                  )}
                </AnimatePresence>
                <iframe
                  key={selected.workbook}
                  src={tableauEmbed(selected)}
                  title={`${selected.title} — Tableau dashboard`}
                  className="absolute inset-0 h-full w-full"
                  loading="lazy"
                  onLoad={() => setLoading(false)}
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={`px-4 sm:px-6 py-16 md:py-24 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto">
          <SectionTitle title="All visualizations" description="Every viz published on my Tableau Public profile. Click one to explore it above." />

          <div className="flex flex-wrap gap-2 mb-10">
            {tags.map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                aria-pressed={tag === t}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${tag === t
                  ? isDark ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-white'
                  : isDark ? 'bg-zinc-900 text-zinc-400 hover:text-white' : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900'
                  }`}
              >
                {t}
              </button>
            ))}
          </div>

          <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {gallery.map((v) => (
                <motion.li
                  key={v.workbook}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={`group overflow-hidden rounded-2xl border transition-shadow hover:shadow-xl ${card}`}
                >
                  <button onClick={() => open(v, true)} className="block w-full text-left" aria-label={`Explore ${v.title}`}>
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100">
                      <img
                        src={tableauThumb(v)}
                        referrerPolicy="no-referrer"
                        alt={`Preview of ${v.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <MousePointerClick className="w-4 h-4" aria-hidden /> Explore
                      </span>
                    </div>
                  </button>
                  <div className="flex items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <h3 className={`font-semibold leading-snug ${isDark ? 'text-white' : 'text-zinc-900'}`}>{v.title}</h3>
                      <p className={`mt-1 text-xs ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{v.tags.join(' · ')}</p>
                    </div>
                    <a
                      href={tableauPage(v)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${v.title} on Tableau Public`}
                      className={`shrink-0 rounded-lg p-2 transition-colors ${isDark ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={contact.tableau}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition-colors ${isDark ? 'border-zinc-700 hover:border-blue-500 hover:text-blue-400' : 'border-zinc-300 hover:border-blue-600 hover:text-blue-600'}`}
            >
              View on Tableau Public <ExternalLink className="w-4 h-4" aria-hidden />
            </a>
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition-colors">
              Discuss a data project <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default AnalyticsPage;
