import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio', href: '#inicio' },
  { id: 'sobre-mi', label: 'Perfil', href: '#sobre-mi' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'habilidades', label: 'Competencias', href: '#habilidades' },
  { id: 'educacion', label: 'Formación', href: '#educacion' },
];

const SECTION_IDS = [...NAV_LINKS.map((link) => link.id), 'contacto'];

export function Navbar() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lockUntil = useRef(0);

  // Progreso de lectura con suavizado físico
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  // El borde y la sombra solo aparecen cuando la página se desplaza
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: la sección que cruza el centro de la pantalla es la activa
  useEffect(() => {
    const targets = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (targets.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveTab(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    // Evita que el resaltado "salte" por las secciones intermedias durante el scroll suave
    lockUntil.current = Date.now() + 900;
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ''}`}>
        <div className={`container ${styles.navbarContent}`}>
          <a
            href="#inicio"
            className={styles.navbarLogo}
            onClick={() => handleLinkClick('inicio')}
          >
            GT<span className={styles.logoDot}>.</span>
            <span className={styles.statusBadge}>
              <span className={styles.statusDot} aria-hidden="true" />
              Disponible
            </span>
          </a>

          {/* Menú de escritorio con píldora deslizante */}
          <nav className={styles.desktopLinks} aria-label="Navegación principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className={styles.activePill}
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                </a>
              );
            })}

            <a
              href="#contacto"
              onClick={() => handleLinkClick('contacto')}
              className={styles.btnNav}
            >
              Contactar
            </a>
          </nav>

          {/* Botón hamburguesa para móviles */}
          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label={isMobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileOpen}
          >
            <span className={`${styles.bar} ${isMobileOpen ? styles.barTopOpen : ''}`} />
            <span className={`${styles.bar} ${isMobileOpen ? styles.barMidOpen : ''}`} />
            <span className={`${styles.bar} ${isMobileOpen ? styles.barBotOpen : ''}`} />
          </button>
        </div>

        {/* Línea de progreso de lectura */}
        <motion.div className={styles.progressBar} style={{ scaleX }} />
      </header>

      {/* Panel desplegable responsivo */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.nav
            className={styles.mobileMenu}
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={styles.mobileLink}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => handleLinkClick('contacto')}
              className={styles.mobileBtnNav}
            >
              Contactar
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}