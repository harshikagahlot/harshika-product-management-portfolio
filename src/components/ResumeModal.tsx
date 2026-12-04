import { useEffect } from 'react';
import { X, FileText } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A181F]/55 backdrop-blur-[2px] p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-[#E6E3EC] rounded-2xl overflow-hidden shadow-[0_28px_60px_-24px_rgba(26,24,31,0.32)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 sm:px-8 py-5 bg-[#F6F2FB] border-b border-[#E6E3EC] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Document Placeholder · Pending Final PDF Upload
            </p>
            <h2
              id="resume-modal-title"
              className="mt-1 font-heading font-bold text-2xl sm:text-3xl text-[#1A181F]"
            >
              Harshika Gahlot — Resume
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume placeholder dialog"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-[#E6E3EC] bg-white text-[#1A181F] hover:bg-[#EBE3F7] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:px-8 space-y-5 text-sm text-[#1A181F] leading-relaxed">
          <div className="bg-[#F6F2FB] border border-[#EBE3F7] rounded-xl p-5 flex items-start gap-4">
            <FileText className="w-5 h-5 text-[#3B1954] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-medium text-[#1A181F]">
                Resume file placeholder
              </p>
              <p className="text-[#595463] text-xs leading-relaxed">
                This slot is reserved for the final PDF resume file. Once supplied, the Resume navigation link and landing button will open the downloadable PDF directly.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <p className="text-xs font-semibold text-[#3B1954] uppercase tracking-wider">
              Verified Summary Reflected in Portfolio
            </p>
            <dl className="divide-y divide-[#E6E3EC] border-y border-[#E6E3EC] text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#595463]">Education</dt>
                <dd className="sm:col-span-2 text-[#1A181F]">
                  Final-semester BTech in Computer Science / Information Technology
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#595463]">Flagship Case Study</dt>
                <dd className="sm:col-span-2 text-[#1A181F]">
                  Independent Spotify Music-Discovery Product Case Study (User Research, Problem Exploration, Competitive Investigation, Solution Thinking &amp; Prototype Plan)
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-[#595463]">Projects &amp; Writing</dt>
                <dd className="sm:col-span-2 text-[#1A181F]">
                  AI Lead Generation &amp; Outreach Automation Platform, HabitMetric, SusWord, Product &amp; Perspective, DEV Community
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="px-6 sm:px-8 py-4 bg-[#F6F2FB] border-t border-[#E6E3EC] flex items-center justify-end gap-3">
          <a
            href="#contact"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium bg-white border border-[#E6E3EC] rounded-lg text-[#1A181F] hover:border-[#9B72CF] transition-colors min-h-[38px] flex items-center"
          >
            Jump to Contact
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium bg-[#3B1954] text-white rounded-lg hover:bg-[#2A103D] transition-colors min-h-[38px] cursor-pointer"
          >
            Return to Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
