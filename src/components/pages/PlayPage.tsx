import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from '../layout/PageHero';
import { BugSquash } from '../game/BugSquash';

const PlayPage: React.FC = () => {
  const { isDark } = useThemeStore();
  usePageMeta('Play', 'Take a break and play Bug Squash, a quick 30-second arcade game on Sijan Kasalawat\'s portfolio.');

  return (
    <>
      <PageHero
        eyebrow="Play"
        title="Take a break."
        description="Every developer's favourite pastime: squashing bugs. You get 30 seconds. How high can you score?"
      />
      <section className={`px-4 sm:px-6 pb-20 md:pb-28 -mt-4 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto">
          <BugSquash />
          <div className="mt-12 text-center">
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-xl border px-6 py-3 font-semibold transition-colors hover:border-blue-600 hover:text-blue-600">
              Need a real bug squasher? Let's talk <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default PlayPage;
