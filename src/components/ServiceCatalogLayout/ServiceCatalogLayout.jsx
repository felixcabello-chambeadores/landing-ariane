import styles from './ServiceCatalogLayout.module.css';

const ServiceCatalogLayout = ({ title, introText, items }) => {
  return (
    <section className={styles.catalogSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Intro Section */}
        <div className={styles.introSection}>
          <h4 className={styles.subheading}>Servicios /</h4>
          <h1 className={styles.mainTitle}>{title}</h1>
          <div className={styles.divider}></div>
          <p className={styles.introText}>
            {introText}
          </p>
        </div>

        {/* Catalog List */}
        <div className={styles.catalogList}>
          {items.map((item) => (
            <div key={item.id} className={styles.catalogItem}>
              
              <div className={styles.textContent}>
                <h2 className={styles.itemTitle}>{item.title}</h2>
                
                {item.specs ? (
                  <ul className={styles.specsList}>
                    {item.specs.map((spec, index) => (
                      <li key={index}>{spec}</li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.itemDescription}>{item.description}</p>
                )}
              </div>
              
              <div className={styles.imageContent}>
                <div className={styles.imageBox}>
                  <img src={item.image} alt={item.title} className={styles.itemImage} />
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Disclaimer Section */}
        <div className={styles.disclaimerBox}>
          <p className={styles.disclaimerText}>*Equipos y servicios sujetos a disposición.</p>
        </div>

      </div>
    </section>
  );
};

export default ServiceCatalogLayout;
