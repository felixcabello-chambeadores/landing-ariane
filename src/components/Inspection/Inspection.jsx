import styles from './Inspection.module.css';

const Inspection = () => {
  return (
    <section className={styles.inspectionSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Title */}
        <div className={styles.titleCol}>
          <h2 className={styles.title}>Inspección & <br /> Certificación</h2>
        </div>

        {/* Right Column: Panel with Cards */}
        <div className={styles.panelCol}>
          <div className={styles.panel}>
            
            {/* Card 1 */}
            <div className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src="/images/tanker.png" alt="Inspección de tanques" className={styles.image} loading="lazy" />
              </div>
              <p className={styles.cardText}>Inspección &<br />Certificación de<br />tanques</p>
            </div>

            {/* Card 2 */}
            <div className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src="/images/caliper.png" alt="Servicios QA/QC" className={styles.image} loading="lazy" />
              </div>
              <p className={styles.cardText}>Servicios<br />QA/QC</p>
            </div>

            {/* Card 3 */}
            <div className={styles.card}>
              <div className={styles.imageWrapper}>
                <img src="/images/testing_machine.png" alt="Ensayos no destructivos" className={styles.image} loading="lazy" />
              </div>
              <p className={styles.cardText}>Ensayos no<br />destructivos</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Inspection;
