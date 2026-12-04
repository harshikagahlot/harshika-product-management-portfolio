import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CURIOSITY_ITEMS, type CuriosityItem } from '../../data/portfolioData';
import { ProjectModal } from '../ProjectModal';

const STICKY_TOPS = [
  'lg:top-24',
  'lg:top-[106px]',
  'lg:top-[116px]',
  'lg:top-[126px]',
  'lg:top-[136px]',
];

const Z_INDICES = ['lg:z-10', 'lg:z-20', 'lg:z-30', 'lg:z-40', 'lg:z-[45]'];

const CARD_TONES = [
  {
    container:
      'bg-white border-[#E6E3EC] text-[#1A181F] shadow-[0_14px_32px_-24px_rgba(26,24,31,0.18)] hover:border-[#9B72CF]',
    meta: 'text-[#7348A8]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-[#F6F2FB] text-[#3B1954]',
  },
  {
    container:
      'bg-[#EBE3F7] border-[#DCD0EE] text-[#1A181F] shadow-[0_16px_36px_-24px_rgba(59,25,84,0.22)] hover:border-[#9B72CF]',
    meta: 'text-[#3B1954]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-white border-[#DCD0EE] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-white text-[#3B1954]',
  },
  {
    container:
      'bg-[#7348A8] border-[#663E98] text-white shadow-[0_18px_40px_-24px_rgba(59,25,84,0.36)] hover:bg-[#643B96]',
    meta: 'text-[#EBE3F7]',
    title: 'text-white',
    desc: 'text-white/95',
    link: 'bg-white border-white text-[#3B1954] hover:bg-[#EBE3F7]',
    detailBtn: 'bg-white/20 text-white',
  },
  {
    container:
      'bg-[#3B1954] border-[#3B1954] text-white shadow-[0_22px_45px_-24px_rgba(26,24,31,0.48)] hover:bg-[#2A103D]',
    meta: 'text-[#EBE3F7]',
    title: 'text-white',
    desc: 'text-[#EBE3F7]',
    link: 'bg-white border-white text-[#3B1954] hover:bg-[#EBE3F7]',
    detailBtn: 'bg-[#4E246E] text-white',
  },
  {
    container:
      'bg-white border-[#E6E3EC] text-[#1A181F] shadow-[0_22px_45px_-24px_rgba(26,24,31,0.28)] hover:border-[#9B72CF]',
    meta: 'text-[#7348A8]',
    title: 'text-[#1A181F]',
    desc: 'text-[#595463]',
    link: 'bg-[#F6F2FB] border-[#E6E3EC] text-[#3B1954] hover:bg-[#3B1954] hover:text-white',
    detailBtn: 'bg-[#F6F2FB] text-[#3B1954]',
  },
];

export function CuriositySection() {
  const [selectedItem, setSelectedItem] = useState<CuriosityItem | null>(null);
  const [filter, setFilter] = useState<'All' | 'Build' | 'Exploration' | 'Writing'>('All');
  const [isDesktop, setIsDesktop] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleFilterChange = (tab: 'All' | 'Build' | 'Exploration' | 'Writing') => {
    setFilter(tab);
    // Keep section anchored in view so switching from 5 cards to 1 card never drops the user into the footer
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 72 || rect.top > window.innerHeight * 0.5) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const visibleItems =
    filter === 'All'
      ? CURIOSITY_ITEMS
      : CURIOSITY_ITEMS.filter((item) => item.filterCategories.includes(filter));

  return (
    <section
      id="curiosity"
      ref={sectionRef}
      aria-labelledby="curiosity-heading"
      className="bg-[#F6F2FB] py-20 sm:py-28 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Column: Heading, Intro & Category Filter */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Projects, Teardowns &amp; Writing
            </p>

            <h2
              id="curiosity-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.5rem] leading-[1.12] tracking-[-0.02em] text-[#1A181F]"
            >
              CURIOSITY IN PRACTICE
            </h2>

            <p className="text-[15px] leading-[1.7] text-[#595463] max-w-lg">
              I&rsquo;m curious about how products work, why people use them, and where their experiences can be improved. I explore these questions through product analysis, independent projects, and writing—turning observations into ideas, experiments, and things I can build.
            </p>

            <div
              role="group"
              aria-label="Filter curiosity items"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#E6E3EC] rounded-xl"
            >
              {(['All', 'Build', 'Exploration', 'Writing'] as const).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterChange(tab)}
                    aria-pressed={active}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer min-h-[36px] ${
                      active
                        ? 'bg-[#3B1954] text-white'
                        : 'text-[#595463] hover:text-[#1A181F]'
                    }`}
                  >
                    {tab === 'All'
                      ? 'All (5)'
                      : tab === 'Build'
                      ? 'Projects (3)'
                      : tab === 'Exploration'
                      ? 'Teardowns'
                      : 'Writing'}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#595463]">
              Uniform stacked cards — click any card for details or use direct external links.
            </p>
          </div>

          {/* Right Column: Single Straight Vertical Line of Uniform Sticky-Stacking Cards */}
          <div className="lg:col-span-6 flex flex-col items-start lg:items-end space-y-6 lg:space-y-8 lg:min-h-[380px] lg:pb-16">
            {visibleItems.map((item, idx) => {
              const globalIndex = CURIOSITY_ITEMS.findIndex((c) => c.id === item.id);
              const tone = CARD_TONES[globalIndex % CARD_TONES.length];
              const stickyClass = isDesktop
                ? `lg:sticky ${STICKY_TOPS[idx % STICKY_TOPS.length]}`
                : '';
              const zClass = Z_INDICES[idx % Z_INDICES.length];

              return (
                <div
                  key={item.id}
                  className={`w-full max-w-[500px] ${stickyClass} ${zClass}`}
                >
                  <motion.article
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 18 }
                    }
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full min-h-[292px] sm:h-[336px] rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-1 ${tone.container}`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-semibold tracking-wide ${tone.meta}`}>
                          0{globalIndex + 1} · {item.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          aria-label={`Read details for ${item.title}`}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 hover:scale-105 cursor-pointer shrink-0 ${tone.detailBtn}`}
                        >
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <h3 className={`font-heading font-semibold text-lg sm:text-[1.18rem] leading-snug ${tone.title}`}>
                        <button
                          type="button"
                          onClick={() => setSelectedItem(item)}
                          className="text-left hover:underline underline-offset-4 cursor-pointer"
                        >
                          {item.title}
                        </button>
                      </h3>

                      <p className={`text-xs ${tone.meta}`}>
                        {item.subtitle}
                      </p>

                      <p className={`text-[13px] leading-relaxed line-clamp-3 ${tone.desc}`}>
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 mt-auto">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors min-h-[34px] whitespace-nowrap ${tone.link}`}
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className={`text-xs font-medium hover:underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap ${tone.meta}`}
                      >
                        Read notes
                      </button>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Project / Exploration Overlay */}
      <ProjectModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
