import { motion } from 'framer-motion';
import { education } from '../../data/data';
import styles from './Education.module.css';

export function Education() {
  const safeEducation = Array.isArray(education) ? education : [];

  if (safeEducation.length === 0) return null;

  return (
    <section id="educacion" className={styles.educationSection}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>TRAYECTORIA // FORMACIÓN ACADÉMICA</span>
            <h2 className={styles.title}>Formación y Certificaciones</h2>
          </div>

          <span className={styles.telemetryTag}>
            INGENIERÍA DE SISTEMAS · ESPECIALIZACIÓN CONTINUA
          </span>
        </div>

        <div className={styles.timeline}>
          {safeEducation.map((item, index) => (
            <motion.article
              key={`${item.institution}-${index}`}
              className={styles.timelineItem}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.12, ease: 'easeOut' }}
            >
              <span className={styles.nodeMarker} aria-hidden="true" />

              <div className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.codeIndex}>EDU // 0{index + 1}</span>
                  <span className={styles.periodBadge}>
                    <span className={styles.pulseDot} />
                    {item.period}
                  </span>
                </div>

                <h3 className={styles.degree}>{item.degree}</h3>

                <div className={styles.institutionRow}>
                  <span className={styles.institution}>{item.institution}</span>
                  {item.location && (
                    <>
                      <span className={styles.separator}>•</span>
                      <span>{item.location}</span>
                    </>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}