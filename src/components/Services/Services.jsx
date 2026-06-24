import styles from './Services.module.css';

const Services = () => {
  return (
    <section className={styles.services} id="servicios">
      <div className={`container ${styles.container}`}>
        <h2 className={styles.title}>
          Soluciones integrales: Ingeniería, desarrollo y fabricación para la gran industria
        </h2>

        <div className={styles.grid}>
          <div className={`glass ${styles.card}`}>
            <h3 className={styles.cardTitle}>Desarrollo de Ingeniería</h3>
            <p className={styles.cardText}>
              Innovación mediante la integración de tecnología. Soluciones de automatización de procesos, memorias de cálculo, proyectos mecánicos e industriales.
            </p>
            <a href="#desarrollo" className={styles.link}>Saber más</a>
          </div>

          <div className={`glass ${styles.card}`}>
            <h3 className={styles.cardTitle}>Fabricación y Manufactura</h3>
            <p className={styles.cardText}>
              Plataforma de fabricación integral para estructuras metálicas, equipos para procesos industriales y manufactura ajustada a requerimientos específicos.
            </p>
            <a href="#fabricacion" className={styles.link}>Saber más</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
