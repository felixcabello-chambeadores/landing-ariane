import styles from './Innovation.module.css';

const Innovation = () => {
  return (
    <section className={styles.innovationSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Left Column: Image */}
        <div className={styles.imageCol}>
          <div className={styles.imageWrapper}>
            <img src="/images/blue_trailer.png" alt="Unidad móvil industrial" className={styles.image} loading="lazy" />
          </div>
        </div>

        {/* Right Column: Text */}
        <div className={styles.textCol}>
          <p className={styles.subtitle}>Más allá del estado del arte</p>
          <h2 className={styles.title}>Buscamos innovación</h2>
        </div>

      </div>
    </section>
  );
};

export default Innovation;
