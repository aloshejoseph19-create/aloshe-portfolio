import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { siteConfig } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { ThemeMode } from '../hooks/useTheme';
import { EASE_EDITORIAL, SPRING_SNAPPY } from '../motion/presets';
import './Header.css';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const navItems = [
  { id: 'about', label: 'About', index: '02' },
  { id: 'projects', label: 'Projects', index: '03' },
  { id: 'skills', label: 'Skills', index: '04' },
  { id: 'experience', label: 'Journey', index: '05' },
  { id: 'exploring', label: 'Exploring', index: '06' },
  { id: 'contact', label: 'Contact', index: '07' },
];

const trackedSections = ['home', ...navItems.map((item) => item.id)];

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(trackedSections, isHome);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleSectionClick = (sectionId: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link
          to="/"
          className="site-brand"
          onClick={() => {
            setMenuOpen(false);
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
            }
          }}
        >
          <motion.span
            className="site-brand__mark"
            aria-hidden="true"
            whileHover={prefersReduced ? undefined : { scale: 1.06, rotate: -3 }}
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            transition={SPRING_SNAPPY}
          >
            {siteConfig.monogram}
          </motion.span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome && item.id === 'projects' && location.pathname.startsWith('/projects'));

            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                className={`site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick(item.id);
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-nav-pill"
                    className="site-nav__pill"
                    transition={SPRING_SNAPPY}
                    aria-hidden="true"
                  />
                )}
                <span className="site-nav__label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <motion.button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            whileHover={prefersReduced ? undefined : { scale: 1.05 }}
            whileTap={prefersReduced ? undefined : { scale: 0.92 }}
            transition={SPRING_SNAPPY}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                className="icon-btn__glyph"
                initial={prefersReduced ? false : { opacity: 0, rotate: -35, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, rotate: 35, scale: 0.75 }}
                transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
              >
                {theme === 'light' ? (
                  <Moon size={18} strokeWidth={1.75} />
                ) : (
                  <Sun size={18} strokeWidth={1.75} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            whileTap={prefersReduced ? undefined : { scale: 0.92 }}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'open'}
                className="icon-btn__glyph"
                initial={prefersReduced ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
              >
                {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        className="site-header__progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-drawer"
            role="dialog"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          >
            <ul className="mobile-drawer__list">
              {navItems.map((item, idx) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={prefersReduced ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, x: -8 }}
                    transition={{
                      duration: 0.3,
                      delay: prefersReduced ? 0 : 0.04 + idx * 0.04,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <a
                      href={`/#${item.id}`}
                      className={`mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSectionClick(item.id);
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="mobile-drawer__index">{item.index}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
            <motion.p
              className="mobile-drawer__note"
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: prefersReduced ? 0 : 0.24 }}
            >
              {siteConfig.name} — {siteConfig.roleLine}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
