import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '/' },
    { 
      name: 'Servicios', 
      href: '/#servicios', 
      dropdown: [
        { name: 'Arriendo de equipos', href: '/arriendo-equipos' },
        { name: 'Servicio de certificaciones', href: '/servicio-certificaciones' },
        { name: 'Servicios digitales', href: '/servicios-digitales' },
        { name: 'Servicios industriales', href: '/servicios-industriales' }
      ]
    },
    { name: 'Nuestro trabajo', href: '/nuestro-trabajo' },
    { name: 'Noticias', href: '/noticias' },
    { name: 'Nuestros clientes', href: '/clientes' },
    { 
      name: 'Sobre Nosotros', 
      href: '/#nosotros',
      dropdown: [
        { name: 'Politica Integrada', href: '/politica' },
        { name: 'Certificación ISO', href: '/certificacion' }
      ]
    },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <Link to="/">
            <span className={styles.logoIcon}>&#x25B2;</span> 
            <span className={styles.logoText}>ARIANE</span>
          </Link>
        </div>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.navOpen : ''}`}>
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.name} className={`${styles.navItem} ${link.dropdown || link.hasDropdown ? styles.hasDropdown : ''}`}>
                {link.href.startsWith('/#') ? (
                  <a href={link.href} className={styles.navLink} onClick={() => !link.dropdown && setMobileMenuOpen(false)}>
                    {link.name} {(link.dropdown || link.hasDropdown) && <span className={styles.caret}>▾</span>}
                  </a>
                ) : (
                  <Link 
                    to={link.href} 
                    className={styles.navLink} 
                    onClick={() => {
                      if (!link.dropdown) setMobileMenuOpen(false);
                      window.scrollTo(0, 0);
                    }}
                  >
                    {link.name} {(link.dropdown || link.hasDropdown) && <span className={styles.caret}>▾</span>}
                  </Link>
                )}
                
                {/* Dropdown Menu */}
                {link.dropdown && (
                  <ul className={styles.dropdownMenu}>
                    {link.dropdown.map((dropItem) => (
                      <li key={dropItem.name}>
                        <Link 
                          to={dropItem.href} 
                          className={styles.dropdownLink} 
                          onClick={() => {
                            setMobileMenuOpen(false);
                            window.scrollTo(0, 0);
                          }}
                        >
                          {dropItem.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link to="/contacto" className="btn btn-outline">
            Contáctanos
          </Link>
          <button 
            className={styles.mobileToggle} 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={styles.hamburger}></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
