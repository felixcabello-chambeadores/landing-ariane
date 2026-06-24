import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'Inicio', href: '/' },
    { name: 'Arriendo de equipos', href: '/#arriendo' },
    { name: 'Servicio de certificaciones', href: '/#certificaciones' },
    { name: 'Servicios digitales', href: '/#digitales' },
    { name: 'Servicios industriales', href: '/#industriales' },
    { name: 'Nuestro trabajo', href: '/#trabajo' },
    { name: 'Nuestros clientes', href: '/clientes' },
    { name: 'Noticias', href: '/#noticias' },
    { name: 'Contacto', href: '/#contacto' },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContent}`}>
        
        {/* Left Column: Brand & About */}
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>&#x25B2;</span> 
            <span className={styles.logoText}>ARIANE</span>
            <div className={styles.logoSubtext}>I N G E N I E R I A</div>
          </div>
          <p className={styles.description}>
            Desde 1996 participamos en el crecimiento del ecosistema empresarial, expandiendo nuestras redes de negocios e integrando a nuevos socios estratégicos, estableciendo una relación de soporte mutuo que nos permite ampliar nuestras capacidades productivas.
          </p>
        </div>

        {/* Center Column: Certification Logo */}
        <div className={styles.certCol}>
          <img src="/images/cert_logo.png" alt="Applus+ Sistema Integrado Systems Certification" className={styles.certLogo} loading="lazy" />
        </div>

        {/* Right Column: Links */}
        <div className={styles.linksCol}>
          <ul className={styles.linkList}>
            {links.map((link) => (
              <li key={link.name}>
                {link.href.startsWith('/#') ? (
                  <a href={link.href} className={styles.link}>{link.name}</a>
                ) : (
                  <Link to={link.href} className={styles.link}>{link.name}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Copyright Bottom Bar */}
      <div className={styles.copyrightBar}>
        <div className="container">
          <p>&copy; {currentYear} Ariane Todos los derechos reservados</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
