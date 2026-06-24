import styles from './Clients.module.css';

const Clients = () => {
  const clients = [
    { name: 'COPEC', logo: '/images/client_placeholder.png' },
    { name: 'PROMET', logo: '/images/client_placeholder.png' },
    { name: 'CMPC', logo: '/images/client_placeholder.png' },
    { name: 'CARTOCOR', logo: '/images/client_placeholder.png' },
    { name: 'AngloAmerican', logo: '/images/client_placeholder.png' },
    { name: 'CSI', logo: '/images/client_placeholder.png' },
    { name: 'MOLYMET', logo: '/images/client_placeholder.png' },
    { name: 'Quebrada Blanca / Teck', logo: '/images/client_placeholder.png' },
    { name: 'ChileMink', logo: '/images/client_placeholder.png' },
    { name: 'MGDL', logo: '/images/client_placeholder.png' },
    { name: 'DUCASSE', logo: '/images/client_placeholder.png' },
    { name: 'elecmetal', logo: '/images/client_placeholder.png' },
    { name: 'International Paper', logo: '/images/client_placeholder.png' },
    { name: 'frusan.', logo: '/images/client_placeholder.png' },
  ];

  return (
    <section className={styles.clientsSection} id="clientes">
      <div className={`container ${styles.container}`}>
        
        <h2 className={styles.title}>Nuestros clientes</h2>
        
        <div className={styles.divider}></div>
        
        <p className={styles.description}>
          Estas son algunas de las empresas con las que hemos tenido el privilegio de colaborar. Cada nombre y logotipo representan una historia de éxito y una relación comercial sólida que valoramos profundamente. Estamos orgullosos de contar con la confianza de estas empresas y esperamos poder brindarte la misma calidad y compromiso excepcional.
        </p>

        <div className={styles.grid}>
          {clients.map((client, index) => (
            <div key={index} className={styles.clientCard}>
              <div className={styles.placeholderLogo}>
                <img 
                  src={client.logo} 
                  alt={`Logo de ${client.name}`} 
                  className={styles.clientLogoImage} 
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <h3 className={styles.thankYou}>¡Gracias por confiar en nosotros!</h3>
      </div>
    </section>
  );
};

export default Clients;
