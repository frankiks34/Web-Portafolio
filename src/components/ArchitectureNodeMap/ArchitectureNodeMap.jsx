import { useRef, useState, useEffect, useMemo } from 'react';
import { motion, motionValue, useTransform, animate } from 'framer-motion';
import { personalInfo } from '../../data/data';
import gustavoPhoto from '../../assets/gustavo.png';
import styles from './ArchitectureNodeMap.module.css';
import { Typed } from '../Effects/Effects';
const NODES_DATA = [
  { id: 0, tag: 'Desarrollo', title: 'Java & Python', sub: 'Backend & Lógica', dx: -365, dy: -175, mx: -110, my: -185, delay: 0.3 },
  { id: 1, tag: 'Gestión TI', title: 'ITIL 4 & ISO 20000', sub: 'Servicios Bancarios', dx: 365, dy: -175, mx: 110, my: -185, delay: 0.4 },
  { id: 2, tag: 'Base de Datos', title: 'Oracle DB Server', sub: 'Consultas & Modelado', dx: -415, dy: 15, mx: -120, my: 0, delay: 0.5 },
  { id: 3, tag: 'Arquitectura', title: 'ArchiMate & Bizagi', sub: 'Procesos & BPMN', dx: 415, dy: 15, mx: 120, my: 0, delay: 0.6 },
  { id: 4, tag: 'Metodologías', title: 'Scrum & GIT', sub: 'Control & Agilidad', dx: -335, dy: 205, mx: -110, my: 185, delay: 0.7 },
  { id: 5, tag: 'Idiomas', title: 'Inglés Avanzado', sub: 'En formación · ICPNA', dx: 335, dy: 205, mx: 110, my: 185, delay: 0.8 },
];
const ROLES = [
  'Ingeniería de Sistemas · 10mo ciclo',
  'Desarrollo en Java y Python',
  'Gestión de servicios TI · ITIL 4',
  'Arquitectura empresarial · ArchiMate',
];
const SPRING_BACK = { type: 'spring', stiffness: 120, damping: 14 };

const basePos = (node, isMobile) => ({
  x: isMobile ? node.mx : node.dx,
  y: isMobile ? node.my : node.dy,
});

/* Líneas de un nodo: hacia el centro y hacia el siguiente nodo.
   Cada componente usa sus hooks en el nivel superior (cumple rules-of-hooks). */
function Connections({ node, next, from, to, isMobile }) {
  const a = basePos(node, isMobile);
  const b = basePos(next, isMobile);
  const x1 = useTransform(from.x, (v) => `calc(50% + ${a.x + v}px)`);
  const y1 = useTransform(from.y, (v) => `calc(50% + ${a.y + v}px)`);
  const x2 = useTransform(to.x, (v) => `calc(50% + ${b.x + v}px)`);
  const y2 = useTransform(to.y, (v) => `calc(50% + ${b.y + v}px)`);

  return (
    <g>
      <motion.line
        x1="50%"
        y1="50%"
        x2={x1}
        y2={y1}
        stroke="rgba(56, 189, 248, 0.45)"
        strokeWidth="1.8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: node.delay }}
      />
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="rgba(148, 163, 184, 0.2)"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        initial={{ opacity: 0 }}
      animate={{ opacity: 1, strokeDashoffset: -16 }}
 transition={{
  opacity: { duration: 0.8, delay: node.delay + 0.2 },
  strokeDashoffset: { duration: 1.4, repeat: Infinity, ease: 'linear' },
}}

      />
    </g>
  );
}

function Node({ node, offset, isMobile, containerRef }) {
  const { x, y } = basePos(node, isMobile);
  const halfW = isMobile ? 67 : 87;
  const halfH = isMobile ? 24 : 36;

  return (
    <motion.div
      className={styles.node}
      style={{
        left: `calc(50% + ${x - halfW}px)`,
        top: `calc(50% + ${y - halfH}px)`,
        x: offset.x,
        y: offset.y,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 160, damping: 16, delay: node.delay }}
      drag
      dragConstraints={containerRef}
      dragElastic={0.12}
      dragTransition={{ power: 0.2, timeConstant: 220 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
    >
      <div className={styles.nodeHeader}>
        <span className={styles.nodeTag}>{node.tag}</span>
        <span className={styles.statusDot} />
      </div>
      <span className={styles.nodeTitle}>{node.title}</span>
      <span className={styles.nodeSub}>{node.sub}</span>
    </motion.div>
  );
}

export function ArchitectureNodeMap() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(max-width: 820px)');
    const onChange = () => setIsMobile(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // motionValue() no es un hook: se crean una sola vez sin llamarlos dentro de un map
  const offsets = useMemo(
    () => NODES_DATA.map(() => ({ x: motionValue(0), y: motionValue(0) })),
    []
  );

  const handleReset = () => {
    offsets.forEach(({ x, y }) => {
      animate(x, 0, SPRING_BACK);
      animate(y, 0, SPRING_BACK);
    });
  };

  return (
    <section
      id="inicio"
      ref={containerRef}
      className={styles.viewport}
      aria-label="Mapa de competencias de Gustavo Tafur"
    >
      <div className={styles.gridBg} />
      <div className={styles.radarRingOuter} />
      <div className={styles.radarRingInner} />

      <svg className={styles.svgLayer} aria-hidden="true">
        {NODES_DATA.map((node, index) => {
          const nextIndex = (index + 1) % NODES_DATA.length;
          return (
            <Connections
              key={node.id}
              node={node}
              next={NODES_DATA[nextIndex]}
              from={offsets[index]}
              to={offsets[nextIndex]}
              isMobile={isMobile}
            />
          );
        })}
      </svg>

      {NODES_DATA.map((node, index) => (
        <Node
          key={node.id}
          node={node}
          offset={offsets[index]}
          isMobile={isMobile}
          containerRef={containerRef}
        />
      ))}

      <motion.div
        className={styles.centerWrapper}
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 130, damping: 15, delay: 0.15 }}
      >
        <div className={styles.centerCore}>
          <img
            src={gustavoPhoto}
            alt={`Foto de ${personalInfo.name}`}
            className={styles.photo}
            width="232"
            height="232"
            fetchPriority="high"
          />
        </div>
        <div className={styles.centerTitle}>
          <h1>{personalInfo.name}</h1>
       <span className={styles.roles}><Typed words={ROLES} /></span>
        </div>
      </motion.div>

      <div className={styles.hudBottom}>
        <span className={styles.telemetry}>SYS.ARCHITECTURE // ARRASTRA Y LANZA LOS NODOS</span>

        <a href="#sobre-mi" className={styles.scrollPrompt}>
          ↓ Explorar Perfil
        </a>

        <button type="button" onClick={handleReset} className={styles.resetBtn}>
          ↻ Reorganizar Red
        </button>
      </div>
    </section>
  );
}