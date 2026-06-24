import styles from './IsoCertification.module.css';

const IsoCertification = () => {
  return (
    <section className={styles.isoSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Header Area */}
        <div className={styles.header}>
          <div>
            <h4 className={styles.subheading}>SISTEMA INTEGRADO DE GESTIÓN</h4>
            <h1 className={styles.title}>Certificaciones ISO – Compromiso con la excelencia</h1>
          </div>
        </div>

        {/* Intro Paragraphs */}
        <div className={styles.intro}>
          <p>
            En <span className={styles.highlight}>Ariane Ingeniería</span>, la mejora continua, la seguridad y el respeto por el medio ambiente son pilares fundamentales de nuestra gestión.
          </p>
          <p>
            Por ello, contamos con un <strong>Sistema Integrado de Gestión (SIG)</strong> certificado bajo las normas internacionales <span className={styles.badge}>ISO 9001</span> <span className={styles.badge}>ISO 14001</span> <span className={styles.badge}>ISO 45001</span>, otorgadas por organismos acreditados.
          </p>
        </div>

        {/* ISO Cards Grid */}
        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={styles.card}>
            <h3 className={`${styles.cardHeader} ${styles.color9001}`}>ISO 9001</h3>
            <h4 className={styles.cardTitle}>Gestión de la Calidad</h4>
            <p className={styles.cardText}>
              Garantiza que todos nuestros procesos —desde la ingeniería y fabricación hasta la entrega final— cumplen con estándares internacionales de calidad, con foco en la satisfacción del cliente y la mejora continua.
            </p>
          </div>

          {/* Card 2 */}
          <div className={styles.card}>
            <h3 className={`${styles.cardHeader} ${styles.color14001}`}>ISO 14001</h3>
            <h4 className={styles.cardTitle}>Gestión Ambiental</h4>
            <p className={styles.cardText}>
              Refleja nuestro compromiso con el medio ambiente, aplicando prácticas responsables que minimizan el impacto ambiental y promueven el uso eficiente de recursos.
            </p>
          </div>

          {/* Card 3 */}
          <div className={styles.card}>
            <h3 className={`${styles.cardHeader} ${styles.color45001}`}>ISO 45001</h3>
            <h4 className={styles.cardTitle}>Seguridad y Salud en el Trabajo</h4>
            <p className={styles.cardText}>
              Nuestra prioridad es proteger a las personas mediante políticas y procedimientos que previenen accidentes y fomentan una cultura de seguridad y bienestar.
            </p>
          </div>
        </div>

        {/* Footer / Compromise Block */}
        <div className={styles.compromiseBlock}>
          <div className={styles.compromiseHeader}>
            <h3>Nuestro compromiso</h3>
          </div>
          <p>
            Estas certificaciones respaldan nuestro propósito de ofrecer soluciones industriales confiables, seguras y sostenibles, fortaleciendo la confianza de nuestros clientes en sectores como la minería, agroindustria, alimentos y energía.
          </p>
          <p>
            En <span className={styles.highlight}>Ariane Ingeniería</span>, la calidad, el medio ambiente y la seguridad no son metas: son parte de nuestra forma de trabajar.
          </p>
        </div>

      </div>
    </section>
  );
};

export default IsoCertification;
