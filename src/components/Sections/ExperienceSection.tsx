import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HiringPitchModal } from '../HiringPitchModal';

const EASTEAM_HIGHLIGHTS = [
  {
    label: 'Customer operations:',
    text: 'Worked with an existing Claude-based email drafting process for customer queries involving returns, payments and related issues. Reviewed drafts against company policies before sending.',
  },
  {
    label: 'Content and social media:',
    text: 'Supported Pinterest and Instagram posting.',
  },
  {
    label: 'Startup exposure:',
    text: 'Attended founder discussions around operations, website updates, launches, vendors and business development.',
  },
  {
    label: 'Tools:',
    text: 'Gained practical exposure to Slack and Notion.',
  },
];

export function ExperienceSection() {
  const [pitchOpen, setPitchOpen] = useState(false);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-white py-20 sm:py-28 border-b border-[#E6E3EC]"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* EASTEAM Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              Experience
            </p>
            <h2
              id="experience-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-[2.25rem] leading-[1.15] tracking-[-0.02em] text-[#1A181F]"
            >
              My first glimpse into startup operations
            </h2>
          </div>

          <div className="lg:col-span-7">
            <article className="rounded-2xl bg-[#F6F2FB] border border-[#E6E3EC] p-6 sm:p-8 shadow-[0_14px_32px_-24px_rgba(26,24,31,0.18)] space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E6E3EC]">
                <h3 className="font-heading font-semibold text-xl text-[#1A181F]">
                  EASTEAM — US-based Startup Internship
                </h3>
                <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
                  June 2026 · 15 days
                </p>
              </div>

              <ul className="space-y-3 text-sm leading-[1.7] text-[#595463]">
                {EASTEAM_HIGHLIGHTS.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="text-[#7348A8] font-semibold shrink-0"
                    >
                      —
                    </span>
                    <span>
                      <strong className="font-semibold text-[#1A181F]">
                        {item.label}
                      </strong>{' '}
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>

        {/* Personal Hiring-Pitch Area */}
        <div className="mt-16 pt-14 border-t border-[#E6E3EC] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-2.5">
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              A Note to Future Teams
            </p>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl leading-[1.2] tracking-[-0.02em] text-[#1A181F]">
              Give me a problem worth understanding.
            </h3>
            <p className="text-[15px] leading-[1.7] text-[#595463]">
              I&rsquo;m looking for my starting point in Product Management.
            </p>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <button
              type="button"
              onClick={() => setPitchOpen(true)}
              className="group w-full max-w-[440px] text-left rounded-2xl bg-[#EBE3F7] border border-[#DCD0EE] p-6 sm:p-7 shadow-[0_16px_34px_-24px_rgba(59,25,84,0.22)] hover:border-[#9B72CF] hover:-translate-y-1 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
            >
              <h4 className="font-heading font-semibold text-lg text-[#1A181F]">
                One last thing before you go&hellip;
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#595463]">
                If you&rsquo;ve made it this far, could you spare one more minute for a note from me?
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1954]">
                <span>Click to read my hiring pitch</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      <HiringPitchModal isOpen={pitchOpen} onClose={() => setPitchOpen(false)} />
    </section>
  );
}
