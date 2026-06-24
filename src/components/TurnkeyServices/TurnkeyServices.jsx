import styles from './TurnkeyServices.module.css';

const TurnkeyServices = () => {
  return (
    <section className={styles.turnkeySection} id="servicios-finales">
      <div className={`container ${styles.container}`}>
        <h2 className={styles.slogan}>
          Levantamiento, ingeniería, fabricación, montaje y entrega final llave en mano.
        </h2>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Servicios digitales</h3>
              <p className={styles.cardText}>
                Monitoreo remoto de condiciones, Data analytics, Impresión 3D, Informática, Automatización, Consultoría y control de procesos.
              </p>
            </div>
            <a href="#digitales" className={styles.link}>
              <span className={styles.linkText}>Ver más</span> <span className={styles.icon}>&rarr;</span>
            </a>
          </div>

          {/* Card 2 */}
          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Servicios industriales</h3>
              <p className={styles.cardText}>
                Montajes, mantenciones, mecanizado CNC, cilindrado, plegado CNC, pintura y granallado, corte por agua, láser y plasma.
              </p>
            </div>
            <a href="#industriales" className={styles.link}>
              <span className={styles.linkText}>Ver más</span> <span className={styles.icon}>&rarr;</span>
            </a>
          </div>

          {/* Card 3 */}
          <div className={styles.card}>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Arriendos, logística y transporte</h3>
              <p className={styles.cardText}>
                Arriendo de equipos y estructuras, Soluciones logísticas, Compras técnicas y Transporte en general.
              </p>
            </div>
            <a href="#logistica" className={styles.link}>
              <span className={styles.linkText}>Ver más</span> <span className={styles.icon}>&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TurnkeyServices;
