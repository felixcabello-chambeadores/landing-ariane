import { Link } from 'react-router-dom';
import { newsData } from '../../data/newsData';
import styles from './NewsPage.module.css';

const NewsPage = () => {
  return (
    <div className={styles.newsPage}>
      
      <div className={`container ${styles.container}`}>
        
        {/* Intro Section */}
        <section className={styles.introSection}>
          <h1 className={styles.mainTitle}>Noticias</h1>
          <div className={styles.divider}></div>
          <p className={styles.introText}>
            Acá ofrecemos una selección de recursos útiles y colaboraciones destacadas en la industria. Desde asociaciones profesionales hasta proveedores de confianza y plataformas educativas, estos enlaces proporcionan información adicional y conexiones valiosas para nuestra comunidad. Explore esta sección para descubrir recursos complementarios y aliados en nuestro continuo compromiso con la excelencia y la innovación.
          </p>
        </section>

        {/* News Grid */}
        <section className={styles.newsGrid}>
          {newsData.map((item) => (
            <div key={item.id} className={styles.newsCard}>
              <div className={styles.cardImageContainer}>
                <img src={item.image} alt={item.title} className={styles.cardImage} />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <Link to={`/noticia/${item.id}`} className={styles.cardBtn}>
                  Ver más
                </Link>
              </div>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
};

export default NewsPage;
