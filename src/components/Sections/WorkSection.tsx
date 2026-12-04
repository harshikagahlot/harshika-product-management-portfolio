import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  SPOTIFY_PROBLEM_STATEMENT,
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
      className="bg-white py-20 sm:py-28 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Column: Problem Statement & Core Product Thinking */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Independent Case Study · Spotify
            </p>

            <h2
              id="work-statement-heading"
              className="font-heading font-bold text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.22] tracking-[-0.02em] text-[#1A181F]"
            >
              &ldquo;{SPOTIFY_PROBLEM_STATEMENT}&rdquo;
            </h2>

            <p className="text-[15px] leading-[1.7] text-[#595463]">
              An independent product study (not professional work for Spotify) based on three exploratory user interviews examining why mood-based discovery stalls when listeners want unfamiliar songs.
            </p>

            <div className="pt-5 border-t border-[#E6E3EC] space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  Proposed Hypothesis
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#1A181F]">
                  An optional AI music discovery assistant combining natural-language mood input, brief fit explanations, and one-step queue refinement.
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  Primary Evaluation Metric
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#595463]">
                  Percentage of assistant sessions in which at least one recommended song is played.
                </p>
              </div>
            </div>

            <p className="text-xs text-[#595463] pt-1">
              Scroll to stack through all 8 stages on the right, or click any card to read in full.
            </p>
          </div>

          {/* Right Column: Single Straight Vertical Line of Uniform Cards Stacking Above One Another */}
          <div className="lg:col-span-6 flex flex-col items-start lg:items-end space-y-6 lg:space-y-8 lg:pb-16">
            {SPOTIFY_CASE_CARDS.map((card, idx) => {
              const style = getCardStyle(card.tone);
              const stickyClass = isDesktop ? `lg:sticky ${STICKY_TOPS[idx]}` : '';
              const zClass = Z_INDICES[idx];

              return (
                <div
                  key={card.id}
                  className={`w-full max-w-[500px] ${stickyClass} ${zClass}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => setSelectedCardId(card.id)}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 20 }
                    }
                    whileInView={
                      prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                    }
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className={`group w-full min-h-[208px] sm:h-[224px] text-left rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 cursor-pointer hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] ${style.container}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs font-semibold tabular-nums tracking-wider ${style.number}`}
                      >
                        {card.number} / 08
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${style.iconWrap}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3
                        className={`font-heading font-semibold text-xl leading-snug ${style.title}`}
                      >
                        {card.title}
                      </h3>
                      <p className={`text-sm leading-relaxed line-clamp-2 ${style.desc}`}>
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
