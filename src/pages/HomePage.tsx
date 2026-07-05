import React, { useState, useMemo } from 'react';
import { Search, Sparkles, AlertCircle, Layers, ArrowDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);
import { COMPONENTS_REGISTRY } from '../data/components-registry';
import { ComponentCard } from '../components/site/ComponentCard';
import { staggerContainer, fadeInUp } from '../lib/motion';

// The 15 categories defined in the design spec
const ALL_CATEGORIES = [
  'Buttons',
  'Cards',
  'Forms',
  'Navbars',
  'Hero Sections',
  'Loaders',
  'Modals',
  'Backgrounds',
  'Animations',
  'Dashboards',
  'Inputs',
  'Pricing Sections',
  'Testimonials',
  'Toggles',
  'Progress Indicators',
] as const;

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Scroll smoothly to gallery grid
  const scrollToBrowse = () => {
    document.getElementById('gallery-grid')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Compute category item counts dynamically from registry
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    ALL_CATEGORIES.forEach((cat) => {
      counts[cat] = COMPONENTS_REGISTRY.filter((c) => c.category === cat).length;
    });
    return counts;
  }, []);

  // Filter components based on search input and active category chip
  const filteredComponents = useMemo(() => {
    return COMPONENTS_REGISTRY.filter((comp) => {
      const matchesSearch =
        comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        comp.category.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory ? comp.category === selectedCategory : true;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 select-none pb-24">
      {/* 1. Hero Block with Ambient Glowing Background */}
      <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden px-6 pt-28">
        
        {/* Floating gradient glow orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              x: [0, 30, -30, 0],
              y: [0, -50, 50, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-[10%] left-[10%] w-[45%] h-[55%] rounded-full bg-violet-600/10 blur-[130px]"
          />
          <motion.div
            animate={{
              x: [0, -40, 20, 0],
              y: [0, 40, -40, 0],
              scale: [1, 0.9, 1.05, 1],
            }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-pink-600/10 blur-[130px]"
          />
        </div>

        {/* Reflected grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        {/* Entrance text container */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center gap-6"
        >
          {/* Top Pill Announcement */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-violet-300 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Interactive Production-Ready Primitives</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-[1.05] max-w-3xl"
          >
            Design Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-pink-500 text-glow">
              Laboratory
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-zinc-400 font-medium max-w-2xl leading-relaxed mt-2"
          >
            A high-end catalog of copy-paste React, TypeScript, and Tailwind CSS components. Optimized for premium Apple aesthetics and smooth transitions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center justify-center gap-4 mt-6"
          >
            <button
              onClick={scrollToBrowse}
              className="px-6 py-3 bg-white text-zinc-950 font-semibold rounded-xl text-sm transition-all duration-200 hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)] flex items-center gap-2 active:scale-95 outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-zinc-950"
            >
              <span>Explore Collection</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-zinc-900/60 text-zinc-300 font-semibold rounded-xl text-sm border border-white/10 hover:border-white/20 hover:text-white hover:bg-zinc-800/60 transition-all duration-200 backdrop-blur-md active:scale-95 outline-none focus:ring-2 focus:ring-zinc-800 focus:ring-offset-2 focus:ring-offset-zinc-950 flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4 text-current" />
              <span>GitHub Core</span>
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. Interactive Search & Filter Gallery */}
      <section id="gallery-grid" className="max-w-7xl mx-auto px-6 sm:px-12 pt-16">
        
        {/* Gallery Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-white/5">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Layers className="w-5.5 h-5.5 text-violet-400" />
              <span>Browse Components</span>
            </h2>
            <p className="text-sm text-zinc-500 font-medium mt-1">Select a category or search for specific design variations.</p>
          </div>

          {/* Search bar widget */}
          <div className="relative w-full md:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-zinc-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900/40 border border-white/10 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none transition-all duration-200 focus:ring-1 focus:ring-violet-500 focus:bg-zinc-900/60"
            />
          </div>
        </div>

        {/* Categories filters chip layout */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 outline-none border ${
              selectedCategory === null
                ? 'bg-white text-zinc-950 border-white font-extrabold shadow-md'
                : 'bg-zinc-900/40 hover:bg-zinc-900/60 text-zinc-400 hover:text-zinc-200 border-white/5'
            }`}
          >
            All Elements ({COMPONENTS_REGISTRY.length})
          </button>
          
          {ALL_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat];
            const isSelected = selectedCategory === cat;
            
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 outline-none border ${
                  isSelected
                    ? 'bg-violet-500 border-violet-500 text-white font-extrabold shadow-[0_4px_12px_rgba(139,92,246,0.2)]'
                    : count > 0
                    ? 'bg-zinc-900/40 hover:bg-zinc-900/60 text-zinc-300 hover:text-zinc-100 border-white/5'
                    : 'bg-zinc-900/10 text-zinc-600 border-transparent cursor-not-allowed opacity-50'
                }`}
                disabled={count === 0}
              >
                {cat} {count > 0 && `(${count})`}
              </button>
            );
          })}
        </div>

        {/* Components cards display grid */}
        <AnimatePresence mode="wait">
          {filteredComponents.length > 0 ? (
            <motion.div
              key="grid"
              variants={staggerContainer}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredComponents.map((comp) => (
                <ComponentCard key={comp.id} component={comp} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full py-20 flex flex-col items-center justify-center text-center gap-4 bg-zinc-900/20 rounded-2xl border border-white/5 backdrop-blur-md"
            >
              <AlertCircle className="w-10 h-10 text-zinc-500 animate-bounce" />
              <div>
                <h3 className="text-lg font-bold text-zinc-200">No Elements Found</h3>
                <p className="text-xs text-zinc-500 font-medium mt-1">Try resetting search filters or keywords.</p>
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
                className="mt-2 text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2 rounded-lg text-zinc-300 hover:text-white transition-all"
              >
                Reset Search Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </section>
    </div>
  );
};

export default HomePage;
