import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, X } from 'lucide-react';
import type { SpotifyCardDetail } from '../data/portfolioData';

interface CaseStudyModalProps {
  card: SpotifyCardDetail | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onSelectOffset: (delta: number) => void;
}

export function CaseStudyModal({
  card,
  currentIndex,
  totalCount,
  onClose,
  onSelectOffset,
}: CaseStudyModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!card) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectOffset(1);
      if (e.key === 'ArrowLeft') onSelectOffset(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [card, onClose, onSelectOffset]);

  if (!card) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[88vh] bg-white border border-[#E6E3EC] rounded-2xl flex flex-col overflow-hidden shadow-[0_28px_60px_-24px_rgba(26,24,31,0.32)]"
      >
        {/* Modal Header */}
        <div className="px-6 sm:px-8 py-5 bg-[#F6F2FB] border-b border-[#E6E3EC] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#3B1954] hover:text-[#1A181F] transition-colors cursor-pointer min-h-[36px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Spotify cards</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs tabular-nums text-[#595463]">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study detail"
              className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Modal Body */}
        <div className="px-6 sm:px-8 py-7 overflow-y-auto space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#7348A8] tabular-nums tracking-wider uppercase">
              {card.number} · Independent Spotify Case Study
            </p>
            <h3
              id="case-modal-title"
              className="mt-1.5 font-heading font-bold text-2xl sm:text-3xl text-[#1A181F] leading-tight"
            >
              {card.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#595463]">
              {card.shortDescription}
            </p>
          </div>

          <div className="divide-y divide-[#E6E3EC] border-t border-[#E6E3EC]">
            {card.sections.map((section) => (
              <div key={section.heading} className="py-4 space-y-2">
                <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  {section.heading}
                </h4>

                {section.paragraphs?.map((paragraph, idx) => (
                  <p key={idx} className="text-[15px] leading-[1.7] text-[#1A181F]">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-[15px] leading-[1.7] text-[#1A181F]">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="text-[#7348A8] font-semibold mt-0.5 shrink-0"
                        >
                          —
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Dedicated Notion Link / Slot */}
          <div className="bg-[#F6F2FB] border border-[#EBE3F7] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-[#595463] leading-relaxed">
              <FileText className="w-4 h-4 text-[#3B1954] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{card.notionNote}</span>
            </div>

            {card.notionUrl && (
              <a
                href={card.notionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#3B1954] text-white text-xs font-medium hover:bg-[#2A103D] transition-colors shrink-0"
              >
                <span>Open Notion Notes</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Footer Controls */}
        <div className="px-6 sm:px-8 py-4 bg-[#F6F2FB] border-t border-[#E6E3EC] flex items-center justify-between gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onSelectOffset(-1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-white border border-[#E6E3EC] rounded-lg text-[#1A181F] hover:border-[#9B72CF] transition-colors min-h-[38px] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectOffset(1)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-colors min-h-[38px] cursor-pointer"
          >
            <span>Next stage</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
