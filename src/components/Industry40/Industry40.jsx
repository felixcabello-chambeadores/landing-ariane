import styles from './Industry40.module.css';

const Industry40 = () => {
  return (
    <section className={styles.industry} id="industria">
      <div className={`container ${styles.container}`}>
        <h2 className={styles.title}>Servicios Integrales para la Industria 4.0</h2>

        <div className={styles.grid}>
          {/* Card 1 */}
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src="/images/plant.png" alt="Planta industrial Ariane" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Somos fabricantes</h3>
              <p className={styles.cardText}>
                Fabricación de estructuras de acero y maquinaria para la industria en general. Específicamente minera, agro y alimentaria.
              </p>
              <a href="#fabricantes" className={styles.link}>Saber más</a>
            </div>
          </div>

          {/* Card 2 */}
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src="/images/parts.png" alt="Manufactura de piezas metálicas y CNC" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Manufactura industrial</h3>
              <p className={styles.cardText}>
                Montajes, mantenciones, mecanizado CNC, cilindrado, plegado CNC, pintura y granallado, corte por agua, láser y plasma.
              </p>
              <a href="#manufactura" className={styles.link}>Saber más</a>
            </div>
          </div>

          {/* Card 3 (New) */}
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src="/images/cad.png" alt="Servicios de Ingeniería CAD" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Servicios de Ingeniería</h3>
              <p className={styles.cardText}>
                Levantamientos, IOT, Data analytics, Informática, Proyectos mecánicos, Planos y Memorias de cálculo.
              </p>
              <a href="#ingenieria" className={styles.link}>Saber más</a>
            </div>
          </div>

          {/* Card 4 (New) */}
          <div className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src="/images/3d.png" alt="Levantamientos 3D" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>Levantamientos 3D</h3>
              <p className={styles.cardText}>
                Scanner 3D con fotogrametría y láser, modelado 3D, Levantamientos en terreno y de piezas especiales.
              </p>
              <a href="#levantamientos3d" className={styles.link}>Saber más</a>
            </div>
          </div>
        </div>

        <div className={styles.buttonContainer}>
          <a href="#proyectos" className={`btn btn-primary ${styles.projectsBtn}`}>
            Mira nuestros proyectos &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};

export default Industry40;
