import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { projects, skills } from '../../data/data';
import './Effects.css';

// Los CSS Modules cambian los nombres de clase pero conservan el original como texto
const CARD =
  '[class*="domainCard"],[class*="specBox"],[class*="channelCard"],[class*="formCard"],[class*="_card_"],[class*="_panel_"]';
const MAGNET = '[class*="btnPrimary"],[class*="btnNav"],[class*="submitBtn"],[class*="scrollPrompt"]';

/* Una sola escucha de puntero: brillo que sigue al cursor, foco dentro de las tarjetas,
   botones magnéticos y paralaje del fondo (variables --px / --py). Solo con mouse. */
export function Interactions() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 140, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 140, damping: 22, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduce || !fine) return undefined;
    setEnabled(true);
    const root = document.documentElement;

    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      root.style.setProperty('--px', ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
      root.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));

      const card = e.target.closest?.(CARD);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }

      const magnet = e.target.closest?.(MAGNET);
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * 0.22;
        const dy = (e.clientY - r.top - r.height / 2) * 0.32;
        magnet.style.translate = `${dx}px ${dy}px`;
      }
    };

    const onOut = (e) => {
      const magnet = e.target.closest?.(MAGNET);
      if (magnet && !magnet.contains(e.relatedTarget)) magnet.style.translate = '';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerout', onOut);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;
  return <motion.div className="fx-glow" aria-hidden="true" style={{ x: sx, y: sy }} />;
}

/* Botón flotante para volver arriba; el anillo muestra cuánto falta por leer */
export function ScrollTop() {
  const { scrollYProgress } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setShow(v > 0.1));

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="fx-top"
          aria-label="Volver al inicio"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg viewBox="0 0 46 46" aria-hidden="true">
            <circle className="track" cx="23" cy="23" r="21" />
            <motion.circle className="bar" cx="23" cy="23" r="21" style={{ pathLength: scrollYProgress }} />
          </svg>
          <span aria-hidden="true">↑</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Texto que se escribe y borra solo; sin movimiento muestra la primera frase */
export function Typed({ words, speed = 65, hold = 1700 }) {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);
  const [count, setCount] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    if (reduce) return undefined;
    const current = words[word];
    let delay = erasing ? speed / 2 : speed;
    if (!erasing && count === current.length) delay = hold;
    if (erasing && count === 0) delay = 320;

    const timer = setTimeout(() => {
      if (!erasing && count === current.length) setErasing(true);
      else if (erasing && count === 0) {
        setErasing(false);
        setWord((word + 1) % words.length);
      } else setCount(count + (erasing ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [count, erasing, word, words, speed, hold, reduce]);

  return (
    <span aria-label={words.join(', ')}>
      <span aria-hidden="true">{reduce ? words[0] : words[word].slice(0, count)}</span>
      <span className="fx-caret" aria-hidden="true" />
    </span>
  );
}

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/* Cifras calculadas desde data.js: si agregas proyectos o skills, se actualizan solas */
export function StatsStrip() {
  const tools = skills.reduce((total, domain) => total + domain.items.length, 0);
  const stats = [
    { value: projects.length, label: 'Proyectos documentados', note: 'Software y gestión TI' },
    { value: tools, label: 'Competencias técnicas', note: 'Stack, gobierno y metodologías' },
    { value: skills.length, label: 'Áreas de dominio', note: 'Del código a la arquitectura' },
    { value: 10, suffix: 'mo', label: 'Ciclo de Ing. de Sistemas', note: 'Universidad Tecnológica del Perú' },
  ];

  return (
    <section className="fx-stats" aria-label="Resumen en cifras">
      <div className="container fx-stats-grid">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="fx-stat"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
          >
            <strong>
              <Counter to={stat.value} suffix={stat.suffix} />
            </strong>
            <span>{stat.label}</span>
            <small>{stat.note}</small>
          </motion.div>
        ))}
      </div>
    </section>
  );
}