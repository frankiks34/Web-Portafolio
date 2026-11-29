import { motion } from 'framer-motion';
import { personalInfo } from '../../data/data';
import styles from './HeroSection.module.css';

const PILLARS = [
  'Pensamiento Analítico',
  'Disciplina Operativa',
  'Arquitectura & Procesos',
  'Soluciones Factibles',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export function HeroSection() {
  return (
    <section id="sobre-mi" className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        {/* Columna Izquierda: Perfil Ejecutivo */}
        <motion.div
          className={styles.heroContent}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.span variants={itemVariants} className={styles.eyebrow}>
            PERFIL // RESUMEN PROFESIONAL
          </motion.span>

          <motion.h2 variants={itemVariants} className={styles.title}>
            Sobre Mí
          </motion.h2>

          <motion.p variants={itemVariants} className={styles.role}>
            {personalInfo.role}
          </motion.p>

          <motion.p variants={itemVariants} className={styles.about}>
            {personalInfo.about}
          </motion.p>

          <motion.div variants={itemVariants} className={styles.pillars}>
            {PILLARS.map((pillar) => (
              <span key={pillar} className={styles.pillarTag}>
                + {pillar}
              </span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className={styles.actions}>
            <a href="#proyectos" className={styles.btnPrimary}>
              Explorar Proyectos →
            </a>
            
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              Perfil en LinkedIn ↗
            </a>
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Especificaciones y Diagnóstico */}
        <motion.aside
          className={styles.dossierCard}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.15, ease: 'easeOut' }}
          aria-label="Ficha técnica profesional"
        >
          <div className={styles.terminalHeader}>
            <div className={styles.dots}>
              <span />
              <span />
              <span />
            </div>
            <span className={styles.terminalPath}>gt-arch://profile/specs</span>
          </div>

          <div className={styles.dossierBody}>
            <div className={styles.specGrid}>
              <div className={styles.specBox}>
                <span className={styles.specLabel}>01 // Nivel Académico</span>
                <span className={styles.specValue}>10mo Ciclo</span>
                <span className={styles.specSub}>Ing. de Sistemas · UTP</span>
              </div>

              <div className={styles.specBox}>
                <span className={styles.specLabel}>02 // Enfoque Técnico</span>
                <span className={styles.specValue}>Software & Gestión TI</span>
                <span className={styles.specSub}>Java, Python, ITIL 4, ISO 20000</span>
              </div>

              <div className={styles.specBox}>
                <span className={styles.specLabel}>03 // Base Operativa</span>
                <span className={styles.specValue}>{personalInfo.location}</span>
                <span className={styles.specSub}>Presencial / Híbrido / Remoto</span>
              </div>

              <div className={styles.specBox}>
                <span className={styles.specLabel}>04 // Idioma Técnico</span>
                <span className={styles.specValue}>Inglés Avanzado</span>
                <span className={styles.specSub}>Certificación ICPNA</span>
              </div>
            </div>

            <div className={styles.statusBar}>
              <span className={styles.statusLeft}>
                <span className={styles.pulseDot} />
                DISPONIBLE PARA OPORTUNIDADES LABORALES
              </span>
              <span>2026</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}