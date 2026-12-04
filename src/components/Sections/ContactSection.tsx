import { ArrowUpRight } from 'lucide-react';
import { EXTERNAL_LINKS, NAV_ITEMS } from '../../data/portfolioData';

export function ContactSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasResumeUrl = Boolean(EXTERNAL_LINKS.resumeUrl);

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#3B1954] text-white pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-14 max-w-2xl space-y-3">
          <p className="text-xs font-semibold text-[#EBE3F7] uppercase tracking-wider">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="font-heading font-bold text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] text-white"
          >
            Open to early-career product roles and thoughtful conversations.
          </h2>
        </div>

        {/* Two-column Deep Plum Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 pb-14 border-b border-[#593275]">
          {/* Column 1: GET IN TOUCH */}
          <div>
            <p className="text-xs font-semibold text-[#EBE3F7] uppercase tracking-wider pb-3 border-b border-[#593275]">
              Get in Touch
            </p>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="text-[#EBE3F7]">
                <span className="text-white font-medium">Email:</span>{' '}
                <a
                  href={`mailto:${EXTERNAL_LINKS.email}`}
                  className="text-[#EBE3F7] hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {EXTERNAL_LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#EBE3F7] hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.productBlog}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#EBE3F7] hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  <span>Product blog — Product &amp; Perspective</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.devCommunity}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#EBE3F7] hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  <span>Dev Community</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: EXPLORE */}
          <div>
            <p className="text-xs font-semibold text-[#EBE3F7] uppercase tracking-wider pb-3 border-b border-[#593275]">
              Explore
            </p>
            <ul className="mt-5 space-y-3.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="text-[#EBE3F7] hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                {hasResumeUrl ? (
                  <a
                    href={EXTERNAL_LINKS.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white font-medium hover:text-[#EBE3F7] hover:underline underline-offset-4 transition-colors"
                  >
                    <span>Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    title="Resume link will be added soon"
                    aria-label="Resume"
                    className="inline-flex items-center gap-1.5 text-white font-medium hover:text-[#EBE3F7] hover:underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    <span>Resume</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EBE3F7]">
          <p className="font-heading font-semibold text-white">
            Harshika Gahlot · Product Management Portfolio
          </p>
          <p>Built with focus on product thinking, research, and execution</p>
        </div>
      </div>
    </footer>
  );
}
