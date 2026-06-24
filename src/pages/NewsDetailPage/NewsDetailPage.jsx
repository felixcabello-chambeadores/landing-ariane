import { useParams, Link } from 'react-router-dom';
import { newsData } from '../../data/newsData';
import styles from './NewsDetailPage.module.css';

const NewsDetailPage = () => {
  const { id } = useParams();
  
  // Find the news item that matches the ID from the URL
  const newsItem = newsData.find(item => item.id === parseInt(id));

  // If the ID doesn't exist in our data, show an error state
  if (!newsItem) {
    return (
      <section className={styles.detailSection}>
        <div className={`container ${styles.container}`}>
          <h1 className={styles.title}>Noticia no encontrada</h1>
          <p className={styles.paragraph}>Lo sentimos, el recurso que estás buscando no existe.</p>
          <Link to="/noticias" className={styles.backBtn}>Volver a Noticias</Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.detailSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Title */}
        <h1 className={styles.title}>{newsItem.title}</h1>
        
        {/* Description Paragraph */}
        <p className={styles.paragraph}>
          {newsItem.description}
        </p>

        {/* Image Container */}
        <div className={styles.imageWrapper}>
          <img 
            src={newsItem.image} 
            alt={newsItem.title} 
            className={styles.detailImage} 
          />
        </div>
        
        {/* Optional back button for better UX */}
        <div className={styles.backLinkContainer}>
           <Link to="/noticias" className={styles.backBtn}>← Volver a Noticias</Link>
        </div>

      </div>
    </section>
  );
};

export default NewsDetailPage;
