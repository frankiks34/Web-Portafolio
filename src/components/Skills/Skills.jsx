import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '../../data/data';
import styles from './Skills.module.css';

export function Skills() {
  const safeSkills = Array.isArray(skills) ? skills : [];
  const [selectedLayer, setSelectedLayer] = useState('Todas');

  if (safeSkills.length === 0) return null;

  const layers = ['Todas', ...new Set(safeSkills.map((s) => s.layer).filter(Boolean))];

  const visibleDomains =
    selectedLayer === 'Todas'
      ? safeSkills
      : safeSkills.filter((domain) => domain.layer === selectedLayer);

  return (
    <section id="habilidades" className={styles.skillsSection}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>STACK & GOBIERNO // CAPACIDADES</span>
            <h2 className={styles.title}>Competencias Técnicas</h2>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label="Filtrar competencias">
            {layers.map((layer) => {
              const isActive = selectedLayer === layer;
              return (
                <button
                  key={layer}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedLayer(layer)}
                  className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                >
                  {layer}
                  {isActive && (
                    <motion.span
                      layoutId="skillsLayerPill"
                      className={styles.activePill}
                      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className={styles.matrixGrid}>
          <AnimatePresence mode="popLayout">
            {visibleDomains.map((domain) => (
              <motion.article
                key={domain.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24 }}
                className={styles.domainCard}
              >
                <div>
                  <div className={styles.cardTop}>
                    <span className={styles.layerCode}>{domain.code}</span>
                    <span className={styles.layerBadge}>{domain.layer}</span>
                  </div>
                  <h3 className={styles.domainTitle}>{domain.domain}</h3>
                  <p className={styles.domainDesc}>{domain.description}</p>
                </div>

                <ul className={styles.skillList}>
                  {domain.items.map((item) => (
                    <li key={item.name} className={styles.skillRow}>
                      <div className={styles.skillInfo}>
                        <span className={styles.skillName}>{item.name}</span>
                        <span className={styles.skillDetail}>{item.detail}</span>
                      </div>
                      <span className={styles.skillLevel}>{item.level}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}