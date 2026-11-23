import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { projects } from '../../data/data';
import styles from './Projects.module.css';

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3H3.5A1.5 1.5 0 0 0 2 4.5v8A1.5 1.5 0 0 0 3.5 14h8a1.5 1.5 0 0 0 1.5-1.5V10" />
      <path d="M9 2h5v5M14 2 7.5 8.5" />
    </svg>
  );
}

export function Projects() {
  const safeProjects = Array.isArray(projects) ? projects : [];
  const [selectedId, setSelectedId] = useState(safeProjects[0]?.id ?? 1);
  const tabRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  if (safeProjects.length === 0) return null;

  const activeIndex = Math.max(
    0,
    safeProjects.findIndex((project) => project.id === selectedId)
  );
  const active = safeProjects[activeIndex];
  const hasDetail = Boolean(active.problem || active.solution || active.impact);

  // Una sola secuencia de entrada, solo cuando la persona cambia de proyecto
  const stagger = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.07 } },
  };
  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 10 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
  };

  // Desplaza únicamente la fila del índice (en celular). scrollIntoView/focus normal también
  // mueven la página entera y pueden empujarla hacia los lados si otra sección se desborda.
  const revealInList = (item) => {
    const list = item?.parentElement;
    if (!list || list.scrollWidth <= list.clientWidth + 1) return;
    const delta = item.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollBy({ left: delta, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const handleKeyDown = (event) => {
    const steps = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (activeIndex + step + safeProjects.length) % safeProjects.length;
    setSelectedId(safeProjects[next].id);
    tabRefs.current[next]?.focus({ preventScroll: true });
    revealInList(tabRefs.current[next]);
  };

  return (
    <section id="proyectos" className={styles.projectsSection}>
      <div className={styles.inner}>
        <div className="container">
          <div className={styles.header}>
            <div>
              <h2 className={styles.title}>Proyectos destacados</h2>
              <p className={styles.lead}>
                Cada caso muestra el problema que había, cómo lo resolví y qué cambió
                después.
              </p>
            </div>
            <p className={styles.hint}>
              Pasa el cursor o haz clic en un proyecto para ver el detalle.
            </p>
          </div>

          <div className={styles.layout}>
            {/* Índice de proyectos */}
            <div
              className={styles.list}
              role="tablist"
              aria-label="Proyectos"
              onKeyDown={handleKeyDown}
            >
              {safeProjects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`project-tab-${project.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="project-panel"
                    tabIndex={isActive ? 0 : -1}
                    onMouseEnter={() => setSelectedId(project.id)}
                    onClick={(event) => {
                      setSelectedId(project.id);
                      revealInList(event.currentTarget);
                    }}
                    className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectRule"
                        className={styles.rule}
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                      />
                    )}
                    <span className={styles.itemTitle}>{project.title}</span>
                    <span className={styles.itemCategory}>
                      {project.category || 'Proyecto'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detalle del proyecto */}
            <div
              id="project-panel"
              role="tabpanel"
              aria-labelledby={`project-tab-${active.id}`}
              className={`${styles.panel} ${hasDetail ? '' : styles.panelCompact}`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  className={`${styles.body} ${hasDetail ? '' : styles.bodyCompact}`}
                  variants={stagger}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                >
                  <motion.div variants={reveal}>
                    <div className={styles.meta}>
                      <span className={styles.category}>
                        {active.category || 'Proyecto'}
                      </span>
                      {active.status && (
                        <span className={styles.status}>
                          <span className={styles.statusDot} />
                          {active.status}
                        </span>
                      )}
                    </div>
                    <h3 className={styles.projectTitle}>{active.title}</h3>
                    <p className={styles.summary}>
                      {active.summary || active.description}
                    </p>
                  </motion.div>

                  {(active.problem || active.solution) && (
                    <motion.div variants={reveal} className={styles.flow}>
                      {active.problem && (
                        <div className={`${styles.flowCol} ${styles.problem}`}>
                          <h4 className={styles.flowLabel}>Problema</h4>
                          <p className={styles.flowText}>{active.problem}</p>
                        </div>
                      )}
                      {active.solution && (
                        <div className={`${styles.flowCol} ${styles.solution}`}>
                          <h4 className={styles.flowLabel}>Solución</h4>
                          <p className={styles.flowText}>{active.solution}</p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {active.impact && (
                    <motion.div variants={reveal} className={styles.result}>
                      <h4 className={styles.resultLabel}>Resultado</h4>
                      <p className={styles.resultText}>{active.impact}</p>
                    </motion.div>
                  )}

                  <motion.div variants={reveal} className={styles.footer}>
                    <ul className={styles.tech}>
                      {(active.technologies || []).map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>

                    <div className={styles.actions}>
                      {active.github && (
                        <a
                          href={active.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          Ver repositorio
                          <ExternalIcon />
                        </a>
                      )}
                      {active.demo && (
                        <a
                          href={active.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          Ver demo
                          <ExternalIcon />
                        </a>
                      )}
                      {!active.github && !active.demo && (
                        <span className={styles.caseNote}>Caso documentado</span>
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
