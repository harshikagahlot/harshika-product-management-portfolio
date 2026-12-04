import { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CuriosityItem } from '../data/portfolioData';

interface ProjectModalProps {
  item: CuriosityItem | null;
  onClose: () => void;
}

export function ProjectModal({ item, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="curiosity-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[88vh] bg-white border border-[#E6E3EC] rounded-2xl flex flex-col overflow-hidden shadow-[0_28px_60px_-24px_rgba(26,24,31,0.32)]"
      >
        <div className="px-6 py-5 bg-[#F6F2FB] border-b border-[#E6E3EC] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              {item.category} · {item.subtitle}
            </p>
            <h3
              id="curiosity-modal-title"
              className="mt-1 font-heading font-bold text-xl sm:text-2xl text-[#1A181F]"
            >
              {item.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5 overflow-y-auto">
          {item.details && (
            <>
              <div className="space-y-1.5">
                <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  Overview
                </h4>
                <p className="text-sm leading-[1.7] text-[#1A181F]">
                  {item.details.whatItDoes}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E6E3EC] space-y-1.5">
                <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                  What I explored &amp; learned
                </h4>
                <p className="text-sm leading-[1.7] text-[#595463]">
                  {item.details.whatILearned}
                </p>
              </div>

              {item.details.considerations.length > 0 && (
                <div className="pt-4 border-t border-[#E6E3EC] space-y-2">
                  <h4 className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
                    Notes &amp; Considerations
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-[#595463]">
                    {item.details.considerations.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-[#9B72CF]">—</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          <div className="pt-4 border-t border-[#E6E3EC] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-colors min-h-[38px]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium border border-[#E6E3EC] rounded-lg text-[#1A181F] hover:bg-[#F6F2FB] transition-colors min-h-[38px] cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
