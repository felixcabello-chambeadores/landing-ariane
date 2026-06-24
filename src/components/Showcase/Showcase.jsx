import styles from './Showcase.module.css';

const Showcase = () => {
  return (
    <section className={styles.showcase} id="trabajo">
      <div className={`container ${styles.showcaseContainer}`}>
        <div className={styles.imageWrapper}>
          <img 
            src="/images/worker.png" 
            alt="Trabajador operando maquinaria en Ariane Ingeniería" 
            className={styles.image}
            loading="lazy"
          />
          <div className={styles.logoWatermark}>ARIANE</div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
