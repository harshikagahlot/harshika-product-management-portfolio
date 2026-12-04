import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Mail, Github, BookOpen, Code2, ArrowUpRight, FileText } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/portfolioData';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end start'],
  });

  // Fast, responsive scroll choreography:
  // As soon as scrolling starts, the portrait lifts up into the header lane, turns oval/circular,
  // and glides left while the About paragraph immediately appears crisp beside her name.
  const photoScale = useTransform(scrollYProgress, [0, 0.14, 0.26], [1, 0.34, 0.14]);
  const photoX = useTransform(scrollYProgress, [0, 0.12, 0.26], ['0vw', '-14vw', '-58vw']);
  const photoY = useTransform(scrollYProgress, [0, 0.14, 0.26], ['0px', '-185px', '-205px']);
  const photoRadius = useTransform(scrollYProgress, [0.02, 0.18], ['16px', '9999px']);
  const photoOpacity = useTransform(scrollYProgress, [0.18, 0.26], [1, 0]);

  // About text starts appearing the moment scrolling begins and reaches full crisp opacity quickly
  const aboutOpacity = useTransform(scrollYProgress, [0.04, 0.17], [0, 1]);
  const aboutY = useTransform(scrollYProgress, [0.04, 0.17], [12, 0]);

  const animateDesktop = isDesktop && !prefersReducedMotion;

  const handleEmailClick = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={trackRef}
      aria-label="Harshika Gahlot"
      className="relative bg-white lg:h-[145vh] border-b border-[#E6E3EC]"
    >
      {/* Anchor target for "About" navigation link — lands at full crisp About visibility */}
      <div
        id="about"
        aria-hidden="true"
        className="hidden lg:block absolute top-[28%] inset-x-0 h-px pointer-events-none"
      />

      {/* Sticky Viewport Stage on Desktop */}
      <div className="lg:sticky lg:top-0 lg:h-screen flex items-center pt-24 pb-16 lg:pt-24 lg:pb-12">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
            {/* LEFT COLUMN: Name + Contact Icons + Resume */}
            <div className="col-span-7 space-y-6 sm:space-y-8">
              <h1 className="font-heading font-bold text-[1.75rem] sm:text-[3.75rem] lg:text-[4.65rem] xl:text-[5.25rem] leading-[0.98] tracking-[-0.03em] text-[#1A181F] uppercase">
                <span className="block">HARSHIKA</span>
                <span className="block mt-1">GAHLOT</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <div
                  className="flex items-center gap-2.5 sm:gap-3"
                  role="group"
                  aria-label="Contact and profile links"
                >
                  <button
                    type="button"
                    onClick={handleEmailClick}
                    title="Email (placeholder in Contact section)"
                    aria-label="Email — jump to email placeholder in Contact section"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBE3F7] hover:bg-[#3B1954] text-[#3B1954] hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={EXTERNAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    aria-label="GitHub profile"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBE3F7] hover:bg-[#3B1954] text-[#3B1954] hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                  >
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={EXTERNAL_LINKS.productBlog}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Product blog — Product & Perspective"
                    aria-label="Product blog — Product and Perspective"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBE3F7] hover:bg-[#3B1954] text-[#3B1954] hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href={EXTERNAL_LINKS.devCommunity}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Dev Community"
                    aria-label="Dev Community profile"
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EBE3F7] hover:bg-[#3B1954] text-[#3B1954] hover:text-white flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                  >
                    <Code2 className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:block w-px h-7 bg-[#E6E3EC]"
                />

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#3B1954] text-white text-xs font-medium tracking-wide hover:bg-[#2A103D] transition-colors min-h-[42px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Portrait initially -> shrinks up-left into logo while concise 5-line About appears beside Name */}
            <div className="col-span-5 relative flex items-center justify-end min-h-[210px] sm:min-h-[340px] lg:min-h-[400px]">
              {/* Portrait Placeholder */}
              <motion.div
                style={
                  animateDesktop
                    ? {
                        scale: photoScale,
                        x: photoX,
                        y: photoY,
                        borderRadius: photoRadius,
                        opacity: photoOpacity,
                        transformOrigin: 'top left',
                      }
                    : undefined
                }
                className="relative z-20 w-full max-w-[155px] sm:max-w-[280px] lg:max-w-[340px] aspect-[3/4] rounded-2xl bg-[#F6F2FB] border border-[#EBE3F7] p-3 sm:p-6 lg:p-7 flex flex-col justify-between overflow-hidden will-change-transform shadow-[0_16px_40px_-28px_rgba(59,25,84,0.22)] pointer-events-none"
              >
                <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-[#595463] uppercase tracking-wider">
                  <span>Portrait</span>
                  <span className="tabular-nums">3 : 4</span>
                </div>

                <div className="my-auto py-3 sm:py-6 border-y border-[#E6E3EC] text-center space-y-1">
                  <p className="font-heading font-semibold text-xs sm:text-lg text-[#1A181F]">
                    Harshika Gahlot
                  </p>
                  <p className="text-[10px] sm:text-xs text-[#595463] max-w-[22ch] mx-auto leading-relaxed">
                    Portrait placeholder — personal photograph to be added.
                  </p>
                </div>

                <div className="text-[10px] sm:text-[11px] text-[#595463]">
                  Editorial Portrait Frame
                </div>
              </motion.div>

              {/* Concise About paragraph revealed quickly beside Name */}
              {animateDesktop && (
                <motion.div
                  style={{ opacity: aboutOpacity, y: aboutY }}
                  className="hidden lg:flex items-center absolute inset-0 z-10"
                >
                  <div className="space-y-2.5 pl-2 max-w-[450px]">
                    <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
                      About
                    </p>
                    <p className="text-[15px] leading-[1.68] text-[#1A181F]">
                      I&rsquo;m a final-semester BTech CSE/IT student exploring early-career opportunities in Product Management. I&rsquo;m naturally curious about why people use products, where they struggle, and what makes an experience better. I explore these questions through user research, product teardowns, writing, and building software. With a technical background and some startup experience at EASTEAM, I&rsquo;m interested in understanding how user needs, technology, and business decisions come together to shape products.
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Mobile & Reduced-Motion Concise About Paragraph right below Landing row */}
          <div
            id={animateDesktop ? undefined : 'about'}
            className={`${animateDesktop ? 'lg:hidden' : ''} mt-10 pt-8 border-t border-[#E6E3EC] max-w-2xl space-y-2`}
          >
            <p className="text-xs font-semibold text-[#7348A8] uppercase tracking-wider">
              About
            </p>
            <p className="text-sm sm:text-[15px] leading-[1.68] text-[#1A181F]">
              I&rsquo;m a final-semester BTech CSE/IT student exploring early-career opportunities in Product Management. I&rsquo;m naturally curious about why people use products, where they struggle, and what makes an experience better. I explore these questions through user research, product teardowns, writing, and building software. With a technical background and some startup experience at EASTEAM, I&rsquo;m interested in understanding how user needs, technology, and business decisions come together to shape products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
