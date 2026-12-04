import { useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { EXTERNAL_LINKS, NAV_ITEMS } from '../data/portfolioData';

interface TopNavProps {
  activeSection: string;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export function TopNav({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: TopNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [identityVisible, setIdentityVisible] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 120);
      setIdentityVisible(latest > 195);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const rightSpacerGrow = useTransform(scrollY, [0, 220], [1, 0]);
  const navGap = useTransform(scrollY, [0, 220], [36, 24]);
  const barHeight = useTransform(scrollY, [0, 220], [84, 62]);
  // Appears cleanly right as the large Hero name completes its glide to the top-left corner
  const identityOpacity = useTransform(scrollY, [195, 255], [0, 1]);
  const identityY = useTransform(scrollY, [195, 255], [4, 0]);

  const hasResumeUrl = Boolean(EXTERNAL_LINKS.resumeUrl);

  const handleNavClick = (id: string) => {
    onCloseMobileMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const desktopResumeClass = `rounded-full border border-[#9B72CF]/60 bg-white text-[#3B1954] font-medium hover:bg-[#3B1954] hover:text-white hover:border-[#3B1954] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] inline-flex items-center ${
    isScrolled ? 'px-4 py-1 text-xs' : 'px-5 py-1.5 text-[13px]'
  }`;

  const mobileHeaderResumeClass =
    'px-3.5 py-1.5 rounded-full text-xs font-medium text-[#3B1954] border border-[#9B72CF]/60 bg-white hover:bg-[#3B1954] hover:text-white transition-colors whitespace-nowrap min-h-[38px] cursor-pointer inline-flex items-center';

  return (
    <>
      {/* Fixed Horizontal Top Navigation (Desktop) */}
      <motion.header
        aria-label="Primary portfolio navigation"
        style={prefersReducedMotion ? undefined : { height: barHeight }}
        className={`hidden lg:flex fixed top-0 inset-x-0 z-40 items-center transition-colors duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E6E3EC]'
            : 'bg-white/80 backdrop-blur-xs border-b border-transparent'
        } ${prefersReducedMotion ? 'h-16' : ''}`}
      >
        <div className="relative w-full max-w-[1360px] mx-auto px-8 xl:px-12 flex items-center">
          {/* Top-Left Full Name Identity (replaces circular HG logo) */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: isScrolled ? 1 : 0 }
                : { opacity: identityOpacity, y: identityY }
            }
            className="lg:absolute lg:left-8 xl:left-12 shrink-0"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              tabIndex={identityVisible ? 0 : -1}
              aria-hidden={!identityVisible}
              title="Harshika Gahlot — Back to top"
              aria-label="Harshika Gahlot — Back to top"
              className="font-heading font-bold text-base tracking-[-0.02em] text-[#3B1954] hover:text-[#2A103D] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B1954]"
            >
              Harshika Gahlot
            </a>
          </motion.div>

          {/* Left Flexible Spacer */}
          <div className="flex-1 min-w-4" aria-hidden="true" />

          {/* Navigation Links — Centered initially, shifts smoothly to upper-right on scroll */}
          <nav aria-label="Section links" className="shrink-0">
            <motion.ul
              style={prefersReducedMotion ? { gap: '24px' } : { gap: navGap }}
              className="flex items-center"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="shrink-0">
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative py-1.5 whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B1954] ${
                        isScrolled ? 'text-[13px]' : 'text-sm'
                      } ${
                        isActive
                          ? 'text-[#3B1954] font-semibold'
                          : 'text-[#595463] hover:text-[#1A181F]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-all duration-200 ${
                          isActive
                            ? 'bg-[#9B72CF] opacity-100'
                            : 'bg-transparent opacity-0'
                        }`}
                      />
                    </a>
                  </li>
                );
              })}

              {/* Outlined Resume Action */}
              <li className="shrink-0">
                {hasResumeUrl ? (
                  <a
                    href={EXTERNAL_LINKS.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={desktopResumeClass}
                  >
                    Resume
                  </a>
                ) : (
                  <button
                    type="button"
                    title="Resume link will be added soon"
                    aria-label="Resume"
                    className={desktopResumeClass}
                  >
                    Resume
                  </button>
                )}
              </li>
            </motion.ul>
          </nav>

          {/* Right Flexible Spacer */}
          <motion.div
            aria-hidden="true"
            style={
              prefersReducedMotion
                ? { flexGrow: isScrolled ? 0 : 1 }
                : { flexGrow: rightSpacerGrow }
            }
          />
        </div>
      </motion.header>

      {/* Mobile & Tablet Compact Fixed Header */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-md border-b border-[#E6E3EC] px-5 flex items-center justify-between gap-3">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          tabIndex={isScrolled ? 0 : -1}
          aria-hidden={!isScrolled}
          className={`font-heading font-semibold text-sm text-[#3B1954] whitespace-nowrap transition-opacity duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] ${
            isScrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          Harshika Gahlot
        </a>

        <div className="flex items-center gap-2 shrink-0">
          {hasResumeUrl ? (
            <a
              href={EXTERNAL_LINKS.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={mobileHeaderResumeClass}
            >
              Resume
            </a>
          ) : (
            <button
              type="button"
              title="Resume link will be added soon"
              aria-label="Resume"
              className={mobileHeaderResumeClass}
            >
              Resume
            </button>
          )}
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#1A181F] border border-[#E6E3EC] rounded-lg hover:bg-[#F6F2FB] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-30 bg-[#F6F2FB] border-t border-[#E6E3EC] overflow-y-auto px-6 py-6"
        >
          <nav aria-label="Mobile section navigation">
            <ul className="divide-y divide-[#E6E3EC]">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between py-3.5 min-h-[44px] text-base transition-colors ${
                        isActive
                          ? 'text-[#3B1954] font-semibold'
                          : 'text-[#595463]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-6 pt-6 border-t border-[#E6E3EC]">
            {hasResumeUrl ? (
              <a
                href={EXTERNAL_LINKS.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onCloseMobileMenu}
                className="w-full py-3 rounded-full bg-[#3B1954] text-white text-sm font-medium min-h-[44px] flex items-center justify-center"
              >
                Resume
              </a>
            ) : (
              <button
                type="button"
                title="Resume link will be added soon"
                onClick={onCloseMobileMenu}
                className="w-full py-3 rounded-full bg-[#3B1954] text-white text-sm font-medium min-h-[44px] cursor-pointer"
              >
                Resume
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
