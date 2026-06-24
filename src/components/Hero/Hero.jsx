import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <div className={`container ${styles.heroContent} animate-fade-in-up`}>
        <div className={styles.logoWrapper}>
          {/* Using text to recreate the logo vibe if image is not present */}
          <h1 className={styles.title}>
            <span className={styles.logoIconLarge}>&#x25B2;</span> ARIANE
          </h1>
          <h2 className={styles.subtitle}>I N G E N I E R I A</h2>
        </div>
        
        <p className={styles.description}>
          Conocemos el valor del tiempo para nuestros clientes, por lo que nos comprometemos a responder de manera oportuna, con resultados satisfactorios.
        </p>
        
        <div className={styles.actionWrapper}>
          <a href="#contacto" className={`btn btn-primary ${styles.heroBtn}`}>
            Contáctanos <span className={styles.arrow}>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
