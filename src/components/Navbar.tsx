import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolio';

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = 'home' }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileOpen(false);

    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
      } else if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', '/');
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'glass-nav-scrolled py-2.5' : 'bg-[#F5F6FC]/72 backdrop-blur-md py-3.5'
      }`}
    >
      <div className="mx-auto flex max-w-[1648px] items-center justify-between px-4 sm:px-7 lg:px-10 xl:px-12">
        {/* Left: Monogram & Name */}
        <Link
          to="/"
          onClick={handleLogoClick}
          className="group flex items-center gap-3 focus-visible:rounded-lg"
          aria-label="Praburam S — Return to homepage"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1451F5] text-[17px] font-extrabold tracking-tight text-white shadow-[0_6px_16px_-4px_rgba(20,81,245,0.45)] transition-transform duration-200 group-hover:scale-[1.03]">
            {PERSONAL_INFO.monogram}
          </span>
          <span className="flex items-center gap-2.5">
            <span className="text-[15px] font-bold tracking-[0.02em] text-[#0B1535] sm:text-base">
              {PERSONAL_INFO.shortName}
            </span>
            <span className="hidden h-4 w-px bg-[#D7E1F2] sm:inline-block" aria-hidden="true" />
            <span className="hidden text-sm font-medium text-[#53617A] sm:inline-block">
              {PERSONAL_INFO.navSubtitle}
            </span>
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome
              ? activeSection === item.id
              : item.id === 'projects' && location.pathname.startsWith('/projects');

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative py-1.5 text-[14px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#1451F5]'
                    : 'text-[#394764] hover:text-[#0B1535]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1451F5]"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Download CV + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFilename}
            className="hidden items-center gap-2 rounded-xl bg-[#071536] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_-6px_rgba(7,21,54,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0F2458] sm:inline-flex"
          >
            <span>Download CV</span>
            <Download className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D7E1F2] bg-white/85 text-[#0B1535] transition-colors hover:bg-white lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div
          id="mobile-navigation-menu"
          className="border-t border-[#D7E1F2] bg-[#F5F6FC]/95 px-5 pb-6 pt-4 backdrop-blur-xl lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome
                ? activeSection === item.id
                : item.id === 'projects' && location.pathname.startsWith('/projects');

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1451F5]/10 font-semibold text-[#1451F5]'
                      : 'text-[#0B1535] hover:bg-white/80'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#1451F5]" />}
                </a>
              );
            })}
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#071536] px-4 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <span>Download CV</span>
              <Download className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
