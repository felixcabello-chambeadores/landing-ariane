import styles from './IntegratedPolicy.module.css';

const IntegratedPolicy = () => {
  return (
    <section className={styles.policySection}>
      <div className={`container ${styles.container}`}>

        {/* Header Area */}
        <div className={styles.header}>
          <div>
            <h4 className={styles.subheading}>ARIANE INGENIERÍA</h4>
            <h1 className={styles.title}>Política Integrada (SGI)</h1>
          </div>
        </div>

        {/* Content Area */}
        <div className={styles.content}>
          <p className={styles.paragraph}>
            Ariane, desarrolla soluciones personalizadas a problemas específicos en la industria metalmecánica, principalmente diseñando y fabricando equipos orientados al transporte, almacenamiento y tratamiento de materias primas y fluidos (lubricantes, combustibles, entre otros).
          </p>
          <p className={styles.paragraph}>
            Tenemos un firme compromiso hacia la calidad de nuestros productos, la sostenibilidad con el medio ambiente y la seguridad de nuestros colaboradores. Nuestro propósito es crear valor tanto para nuestros clientes, como para el entorno humano y ambiental que nos rodea, manteniendo nuestra orientación dirigida a la responsabilidad empresarial y visión de futuro.
          </p>

          <h3 className={styles.listTitle}>Ariane se compromete a:</h3>

          <ul className={styles.commitmentsList}>
            <li>Garantizar la calidad de nuestros productos y servicios mediante la mejora continua.</li>
            <li>Cumplir con los estándares y normativas de calidad aplicables a nuestra industria.</li>
            <li>Implementar sistemas de gestión de calidad efectivos.</li>
            <li>Mejorar continuamente el sistema de gestión integrado, logrando la satisfacción de nuestros clientes.</li>
            <li>Cumplir con las normativas ambientales y esforzarnos por superar los requisitos legales aplicables.</li>
            <li>Compromiso con la protección del medio ambiente, incluida la prevención de la contaminación, uso sostenible de recursos, mitigar y adaptación al cambio climático.</li>
            <li>Promover la eficiencia en el uso de recursos y la reducción de residuos.</li>
            <li>Eliminar los peligros cuando sea factible y reducir los riesgos para la Seguridad y salud en el trabajo SST.</li>
            <li>Fomentar la participación y consulta activa de los empleados en la identificación y gestión de riesgos.</li>
            <li>Proporcionar un entorno de trabajo seguro y saludable para todos los empleados.</li>
            <li>Cumplir con todas las leyes y regulaciones de seguridad y salud ocupacional aplicables.</li>
            <li>Mantener una mejora continua del sistema de gestión.</li>
            <li>Concientizar y sensibilizar a los miembros de la organización respecto a la necesidad de prevenir las lesiones y el deterioro de la salud relacionados con el trabajo.</li>
          </ul>

          <p className={styles.paragraph} style={{ marginTop: '2rem' }}>
            Esta política guía nuestras decisiones y acciones diarias. Es conocida, comprendida y asumida por todo el equipo de Ariane, y se encuentra disponible para nuestros clientes, proveedores y demás partes interesadas.
          </p>
        </div>

        {/* Download Action Area */}
        <div className={styles.downloadSection}>
          <p className={styles.downloadText}>
            Puedes descargar el documento oficial de nuestra Política Integrada en formato PDF para tus registros.
          </p>
          <a href="/docs/ariane_politica.pdf" download className={`btn btn-primary ${styles.downloadBtn}`}>
            Descargar PDF Original
          </a>
        </div>

      </div>
    </section>
  );
};

export default IntegratedPolicy;
