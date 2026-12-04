import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  SPOTIFY_PROBLEM_STATEMENT,
  SPOTIFY_SUPPORTING_TEXT,
  SPOTIFY_HYPOTHESIS,
  SPOTIFY_PRIMARY_METRIC,
  SPOTIFY_CASE_CARDS,
  type SpotifyCardDetail,
} from '../../data/portfolioData';
import { CaseStudyModal } from '../CaseStudyModal';

const STICKY_TOPS = [
  'lg:top-24',
  'lg:top-[104px]',
  'lg:top-[112px]',
  'lg:top-[120px]',
  'lg:top-[128px]',
  'lg:top-[136px]',
  'lg:top-[144px]',
  'lg:top-[152px]',
];

const Z_INDICES = [
  'lg:z-10',
  'lg:z-20',
  'lg:z-30',
  'lg:z-40',
  'lg:z-[45]',
  'lg:z-[46]',
  'lg:z-[47]',
  'lg:z-[48]',
];

export function WorkSection() {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const selectedIndex = SPOTIFY_CASE_CARDS.findIndex(
    (card) => card.id === selectedCardId
  );
  const selectedCard: SpotifyCardDetail | null =
    selectedIndex >= 0 ? SPOTIFY_CASE_CARDS[selectedIndex] : null;

  const handleSelectOffset = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIdx =
      (selectedIndex + delta + SPOTIFY_CASE_CARDS.length) %
      SPOTIFY_CASE_CARDS.length;
    setSelectedCardId(SPOTIFY_CASE_CARDS[nextIdx].id);
  };

  const getCardStyle = (tone: SpotifyCardDetail['tone']) => {
    switch (tone) {
      case 'plum':
        return {
          container:
            'bg-[#3B1954] border-[#3B1954] text-white shadow-[0_22px_45px_-24px_rgba(26,24,31,0.48)] hover:bg-[#2A103D]',
          number: 'text-[#EBE3F7]',
          title: 'text-white',
          desc: 'text-[#EBE3F7]',
          iconWrap: 'bg-[#4E246E] text-white',
        };
      case 'softPurple':
        return {
          container:
            'bg-[#7348A8] border-[#663E98] text-white shadow-[0_18px_40px_-24px_rgba(59,25,84,0.36)] hover:bg-[#643B96]',
          number: 'text-[#EBE3F7]',
          title: 'text-white',
          desc: 'text-white/95',
          iconWrap: 'bg-white/20 text-white',
        };
      case 'light':
        return {
          container:
            'bg-[#EBE3F7] border-[#DCD0EE] text-[#1A181F] shadow-[0_16px_34px_-24px_rgba(59,25,84,0.22)] hover:border-[#9B72CF]',
          number: 'text-[#3B1954]',
          title: 'text-[#1A181F]',
          desc: 'text-[#595463]',
          iconWrap: 'bg-white text-[#3B1954]',
        };
      default:
        return {
          container:
            'bg-[#F6F2FB] border-[#E6E3EC] text-[#1A181F] shadow-[0_14px_30px_-24px_rgba(26,24,31,0.18)] hover:border-[#9B72CF]',
          number: 'text-[#7348A8]',
          title: 'text-[#1A181F]',
          desc: 'text-[#595463]',
          iconWrap: 'bg-white text-[#3B1954]',
        };
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-statement-heading"
      className="bg-white py-24 sm:py-32 lg:py-36 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Column: Problem Statement & Core Product Thinking */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 max-w-[460px]">
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Independent Case Study · Spotify
            </p>

            <h2
              id="work-statement-heading"
              className="font-heading font-bold text-2xl sm:text-[1.75rem] lg:text-[1.95rem] leading-[1.26] tracking-[-0.02em] text-[#1A181F]"
            >
              &ldquo;{SPOTIFY_PROBLEM_STATEMENT}&rdquo;
            </h2>

            <p className="text-[15px] leading-[1.75] text-[#595463]">
              {SPOTIFY_SUPPORTING_TEXT}
            </p>

            <div className="pt-5 border-t border-[#E6E3EC] space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  Proposed Hypothesis
                </p>
                <p className="mt-1.5 text-sm leading-[1.7] text-[#1A181F]">
                  {SPOTIFY_HYPOTHESIS}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  Primary Evaluation Metric
                </p>
                <p className="mt-1.5 text-sm leading-[1.7] text-[#595463]">
                  {SPOTIFY_PRIMARY_METRIC}
                </p>
              </div>
            </div>

            <p className="text-xs text-[#595463] pt-1">
              Scroll to stack through all {SPOTIFY_CASE_CARDS.length} stages on the right, or click any card to read in full.
            </p>
          </div>

          {/* Right Column: Slimmer Uniform Cards Stacked at Alternating Left/Right Angles */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col items-start lg:items-end space-y-8 lg:space-y-12 lg:pr-4 lg:pb-20">
            {SPOTIFY_CASE_CARDS.map((card, idx) => {
              const style = getCardStyle(card.tone);
              const stickyClass = isDesktop ? `lg:sticky ${STICKY_TOPS[idx]}` : '';
              const zClass = Z_INDICES[idx];
              const tiltDeg = idx % 2 === 0 ? -1.5 : 1.5;

              return (
                <div
                  key={card.id}
                  className={`w-full max-w-[420px] ${stickyClass} ${zClass}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    initial={
                      prefersReducedMotion
                        ? { rotate: tiltDeg }
                        : { opacity: 0, y: 18, rotate: tiltDeg }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? { rotate: tiltDeg }
                        : { opacity: 1, y: 0, rotate: tiltDeg }
                    }
                    whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className={`group w-full min-h-[172px] sm:h-[184px] text-left rounded-2xl border p-4 sm:px-5 sm:py-4 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] ${style.container}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs font-semibold tabular-nums tracking-wider ${style.number}`}
                      >
                        {card.number} / {String(SPOTIFY_CASE_CARDS.length).padStart(2, '0')}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${style.iconWrap}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3
                        className={`font-heading font-semibold text-[17px] sm:text-lg leading-snug ${style.title}`}
                      >
                        {card.title}
                      </h3>
                      <p className={`text-[13px] leading-[1.55] line-clamp-3 ${style.desc}`}>
                        {card.shortDescription}
                      </p>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Focused Overlay Modal preserving homepage scroll position */}
      <CaseStudyModal
        card={selectedCard}
        currentIndex={selectedIndex}
        totalCount={SPOTIFY_CASE_CARDS.length}
        onClose={() => setSelectedCardId(null)}
        onSelectOffset={handleSelectOffset}
      />
    </section>
  );
}
