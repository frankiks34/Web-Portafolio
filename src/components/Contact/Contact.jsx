import { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/data';
import styles from './Contact.module.css';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [sentNotice, setSentNotice] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: '',
  });

  const email = personalInfo?.email || '';
  const phone = personalInfo?.phone || '';
  const linkedin = personalInfo?.linkedin || '#';
  const location = personalInfo?.location || 'Lima, Perú';
  const cleanPhone = phone.replace(/\s+/g, '');

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subjectText = encodeURIComponent(
      formData.subject.trim() || `Contacto desde Portafolio — ${formData.name}`
    );
    const bodyText = encodeURIComponent(
      `Hola Gustavo,\n\nSoy ${formData.name}.\n\n${formData.message}`
    );

    window.location.href = `mailto:${email}?subject=${subjectText}&body=${bodyText}`;
    setSentNotice(true);
  };

  return (
    <section id="contacto" className={styles.contactSection}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>CONEXIÓN // CANALES DIRECTOS</span>
            <h2 className={styles.title}>Contacto</h2>
          </div>

          <span className={styles.availabilityBadge}>
            <span className={styles.pulseDot} />
            DISPONIBLE PARA OPORTUNIDADES TI
          </span>
        </div>

        <motion.div
          className={styles.grid}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* Columna Izquierda: Canales directos */}
          <div className={styles.infoColumn}>
            <p className={styles.lead}>
              ¿Buscas apoyo en desarrollo de software, gestión de servicios TI o análisis de procesos? Escríbeme directamente por cualquiera de estos canales.
            </p>

            <div className={styles.channelList}>
              <div className={styles.channelCard}>
                <div className={styles.channelMeta}>
                  <span className={styles.channelLabel}>Correo Electrónico</span>
                  <span className={styles.channelValue}>{email}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`${styles.actionBtn} ${copied ? styles.actionBtnCopied : ''}`}
                >
                  {copied ? 'Copiado ✓' : 'Copiar'}
                </button>
              </div>

              <div className={styles.channelCard}>
                <div className={styles.channelMeta}>
                  <span className={styles.channelLabel}>Teléfono / WhatsApp</span>
                  <span className={styles.channelValue}>{phone}</span>
                </div>
                <a
                  href={`tel:${cleanPhone}`}
                  className={styles.actionBtn}
                >
                  Llamar ↗
                </a>
              </div>

              <div className={styles.channelCard}>
                <div className={styles.channelMeta}>
                  <span className={styles.channelLabel}>Perfil Profesional</span>
                  <span className={styles.channelValue}>LinkedIn · Gustavo Tafur</span>
                </div>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.actionBtn}
                >
                  Conectar ↗
                </a>
              </div>
            </div>

            <div className={styles.locationBox}>
              BASE OPERATIVA // {location}
            </div>
          </div>

          {/* Columna Derecha: Formulario rápido */}
          <div className={styles.formCard}>
            <div className={styles.terminalHeader}>
              <div className={styles.dots}>
                <span />
                <span />
                <span />
              </div>
              <span className={styles.terminalTitle}>gt-arch://dispatch-message</span>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldRow}>
                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-name" className={styles.label}>
                    Nombre o Empresa
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Ej. María Gómez / TechCorp"
                    value={formData.name}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>

                <div className={styles.fieldGroup}>
                  <label htmlFor="contact-subject" className={styles.label}>
                    Asunto
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Oportunidad laboral / Proyecto"
                    value={formData.subject}
                    onChange={handleChange}
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="contact-message" className={styles.label}>
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Cuéntame brevemente sobre el puesto o proyecto..."
                  value={formData.message}
                  onChange={handleChange}
                  className={styles.textarea}
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                Preparar Correo →
              </button>

              {sentNotice && (
                <p className={styles.feedbackNote}>
                  ✓ Se abrió tu cliente de correo con el mensaje listo para enviar.
                </p>
              )}
            </form>
          </div>
        </motion.div>

        {/* Pie de página */}
        <footer className={styles.footer}>
          <p className={styles.footerBrand}>
            GT<span>.</span> {personalInfo?.name} · Ingeniería de Sistemas
          </p>
          <a href="#inicio" className={styles.backTop}>
            ↑ Volver al diagrama
          </a>
        </footer>
      </div>
    </section>
  );
}