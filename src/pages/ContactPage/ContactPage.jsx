import styles from './ContactPage.module.css';
import { FaMapMarkerAlt, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const ContactPage = () => {
  return (
    <section className={styles.contactSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Title */}
        <h1 className={styles.mainTitle}>Contacto</h1>
        
        {/* Main Layout: Form + Map */}
        <div className={styles.mainGrid}>
          
          {/* Left Column: Form */}
          <div className={styles.formContainer}>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              
              <div className={styles.inputGroup}>
                <label htmlFor="nombre">Nombre: *</label>
                <input type="text" id="nombre" name="nombre" required />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="correo">Correo: *</label>
                <input type="email" id="correo" name="correo" required />
              </div>

              <div className={styles.inputGroup}>
                <label htmlFor="telefono">Teléfono: *</label>
                <input type="tel" id="telefono" name="telefono" defaultValue="912345678" required />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="mensaje">Mensaje: *</label>
                <textarea id="mensaje" name="mensaje" rows="3" required></textarea>
              </div>



              {/* Submit Button */}
              <div className={styles.submitContainer}>
                <button type="submit" className={styles.submitBtn}>
                  Enviar Formulario
                </button>
              </div>

            </form>
          </div>

          {/* Right Column: Map */}
          <div className={styles.mapContainer}>
            <iframe 
              src="https://maps.google.com/maps?q=Ariane%20Chile%20Ingenieria%20Rancagua&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
              className={styles.mapIframe}
            ></iframe>
          </div>

        </div>

        {/* Contact Method Cards */}
        <div className={styles.cardsGrid}>
          
          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <FaMapMarkerAlt />
            </div>
            <h4 className={styles.cardTitle}>Nuestra dirección</h4>
            <div className={styles.divider}></div>
            <p className={styles.cardText}>San Ramon 6885, Rancagua</p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <FaLinkedin />
            </div>
            <h4 className={styles.cardTitle}>Búscanos en linkedin</h4>
            <div className={styles.divider}></div>
            <p className={styles.cardText}>arianeingenieria</p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <FaInstagram />
            </div>
            <h4 className={styles.cardTitle}>Siguenos en instagram</h4>
            <div className={styles.divider}></div>
            <p className={styles.cardText}>@ariane_ingenieria</p>
          </div>

          <div className={styles.contactCard}>
            <div className={styles.cardIcon}>
              <FaEnvelope />
            </div>
            <h4 className={styles.cardTitle}>Correo electrónico</h4>
            <div className={styles.divider}></div>
            <p className={styles.cardText}>contacto@ariane.cl</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactPage;
