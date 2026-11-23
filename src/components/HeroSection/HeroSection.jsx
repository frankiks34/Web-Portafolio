import { personalInfo } from '../../data/data';
import styles from './HeroSection.module.css';
import { ArchitectureNodeMap } from '../ArchitectureNodeMap/ArchitectureNodeMap';
import { motion } from 'framer-motion';

const containerVariants = {
hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export function HeroSection() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        {/* Mitad izquierda: Carga escalonada por partes */}
        <motion.div
          className={styles.heroContent}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={itemVariants} className={styles.heroBadge}>
            Disponible para oportunidades laborales
          </motion.span>

          <motion.h1 variants={itemVariants} className={styles.title}>
            {personalInfo.name}
          </motion.h1>

          <motion.h2 variants={itemVariants} className={styles.role}>
            {personalInfo.role}
          </motion.h2>

          <motion.p variants={itemVariants} className={styles.about}>
            {personalInfo.about}
          </motion.p>

          <motion.div variants={itemVariants} className={styles.actions}>
            <a href="#proyectos" className={styles.btnPrimary}>
              Ver Proyectos
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnSecondary}
            >
              LinkedIn
            </a>
          </motion.div>
        </motion.div>

        
      </div>
    </section>
  );
}