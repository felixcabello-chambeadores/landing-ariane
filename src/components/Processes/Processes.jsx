import styles from './Processes.module.css';

const Processes = () => {
  return (
    <section className={styles.processesSection}>
      <div className={`container ${styles.container}`}>
        <div className={styles.panel}>
          {/* Row 1 */}
          <div className={styles.row}>
            <div className={styles.imageCol}>
              <img src="/images/special_parts.png" alt="Piezas especiales" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.textCol}>
              <h3 className={styles.title}>Piezas especiales</h3>
              <p className={styles.subtitle}>Mecanizado CNC</p>
            </div>
          </div>

          <hr className={styles.divider} />

          {/* Row 2 */}
          <div className={styles.row}>
            <div className={styles.imageCol}>
              <img src="/images/laser_cutting.png" alt="Corte de metal CNC" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.textCol}>
              <h3 className={styles.title}>Corte de metal CNC</h3>
              <p className={styles.subtitle}>Equipos de corte láser, plasma, oxígeno e hilo (EDM)</p>
            </div>
          </div>

          <hr className={styles.divider} />

          {/* Row 3 */}
          <div className={styles.row}>
            <div className={styles.imageCol}>
              <img src="/images/cnc_bending.png" alt="Plegado CNC" className={styles.image} loading="lazy" />
            </div>
            <div className={styles.textCol}>
              <h3 className={styles.title}>Plegado CNC</h3>
              <p className={styles.subtitle}>Precisión, automatización y eficiencia</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Processes;
