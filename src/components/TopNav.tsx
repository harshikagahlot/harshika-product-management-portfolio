import { useEffect, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

interface TopNavProps {
  activeSection: string;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenResume: () => void;
}

export function TopNav({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenResume,
}: TopNavProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 120);
    });
    return () => unsubscribe();
  }, [scrollY]);

  const rightSpacerGrow = useTransform(scrollY, [0, 220], [1, 0]);
  const navGap = useTransform(scrollY, [0, 220], [36, 24]);
  const barHeight = useTransform(scrollY, [0, 220], [84, 62]);
  // Appears seamlessly right as the Hero portrait reaches the top-left corner
  const profileOpacity = useTransform(scrollY, [170, 260], [0, 1]);
  const profileScale = useTransform(scrollY, [170, 260], [0.85, 1]);

  const handleNavClick = (id: string) => {
    onCloseMobileMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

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
        <div className="w-full max-w-[1360px] mx-auto px-8 xl:px-12 flex items-center">
          {/* Top-Left Fixed Circular Profile Mark */}
          <motion.div
            style={
              prefersReducedMotion
                ? { opacity: isScrolled ? 1 : 0 }
                : { opacity: profileOpacity, scale: profileScale }
            }
            className="shrink-0"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              tabIndex={isScrolled ? 0 : -1}
              aria-hidden={!isScrolled}
              title="Harshika Gahlot — Back to top"
              aria-label="Harshika Gahlot — Back to top"
              className="group flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B1954]"
            >
              <span className="w-9 h-9 rounded-full bg-[#EBE3F7] border border-[#9B72CF]/60 flex items-center justify-center text-xs font-heading font-bold tracking-tight text-[#3B1954] group-hover:bg-[#3B1954] group-hover:text-white transition-colors shrink-0">
                HG
              </span>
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
                <button
                  type="button"
                  onClick={onOpenResume}
                  className={`rounded-full border border-[#9B72CF]/60 bg-white text-[#3B1954] font-medium hover:bg-[#3B1954] hover:text-white hover:border-[#3B1954] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954] ${
                    isScrolled ? 'px-4 py-1 text-xs' : 'px-5 py-1.5 text-[13px]'
                  }`}
                >
                  Resume
                </button>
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
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B1954]"
        >
          <span
            className={`w-7 h-7 rounded-full bg-[#EBE3F7] border border-[#9B72CF]/50 flex items-center justify-center text-[11px] font-heading font-bold text-[#3B1954] transition-opacity duration-200 ${
              isScrolled ? 'opacity-100' : 'opacity-85'
            }`}
          >
            HG
          </span>
          <span className="font-heading font-semibold text-sm text-[#1A181F] whitespace-nowrap">
            Harshika Gahlot
          </span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium text-[#3B1954] border border-[#9B72CF]/60 bg-white hover:bg-[#3B1954] hover:text-white transition-colors whitespace-nowrap min-h-[38px] cursor-pointer"
          >
            Resume
          </button>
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
            <button
              type="button"
              onClick={() => {
                onCloseMobileMenu();
                onOpenResume();
              }}
              className="w-full py-3 rounded-full bg-[#3B1954] text-white text-sm font-medium min-h-[44px] cursor-pointer"
            >
              View Resume (Placeholder)
            </button>
          </div>
        </div>
      )}
    </>
  );
}
