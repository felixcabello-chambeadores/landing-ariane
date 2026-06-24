import { useState } from 'react';
import { FaBuilding, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './PortfolioPage.module.css';
import { portfolioData } from '../../data/portfolioData';

const PortfolioPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Pagination logic
  const totalPages = Math.ceil(portfolioData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = portfolioData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const nextPage = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return (
    <section className={styles.portfolioSection}>
      <div className={`container ${styles.container}`}>
        
        {/* Intro Section */}
        <div className={styles.introSection}>
          <h4 className={styles.subheading}>Galería /</h4>
          <h1 className={styles.mainTitle}>Nuestro trabajo</h1>
          <div className={styles.divider}></div>
          <p className={styles.introText}>
            Explore nuestra galería para descubrir ejemplos inspiradores de nuestro trabajo y la calidad de nuestros servicios.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className={styles.portfolioGrid}>
          {currentItems.map((project) => (
            <div key={project.id} className={styles.projectCard}>
              
              <div className={styles.cardImageContainer}>
                <img src={project.image} alt={project.title} className={styles.cardImage} />
              </div>
              
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                
                {/* Pills/Tags for Client and Location */}
                <div className={styles.tagsContainer}>
                  <span className={styles.tagClient}>
                    <span className={styles.tagIcon}><FaBuilding /></span> {project.client}
                  </span>
                  <span className={styles.tagLocation}>
                    <span className={styles.tagIcon}><FaMapMarkerAlt /></span> {project.location}
                  </span>
                </div>
                
                <p className={styles.cardDescription}>
                  {project.description}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Paginator */}
        {totalPages > 1 && (
          <div className={styles.paginationContainer}>
            <button 
              className={styles.pageBtn} 
              onClick={prevPage} 
              disabled={currentPage === 1}
            >
              &laquo;
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                className={`${styles.pageBtn} ${currentPage === index + 1 ? styles.activePage : ''}`}
                onClick={() => paginate(index + 1)}
              >
                {index + 1}
              </button>
            ))}

            <button 
              className={styles.pageBtn} 
              onClick={nextPage} 
              disabled={currentPage === totalPages}
            >
              &raquo;
            </button>
          </div>
        )}

        {/* Closing Paragraph */}
        <div className={styles.closingSection}>
          <p className={styles.closingText}>
            Destacamos nuestra trayectoria y experiencia en la ejecución exitosa de una amplia variedad de proyectos. Desde grandes infraestructuras hasta soluciones personalizadas para clientes individuales, cada proyecto refleja nuestro compromiso con la excelencia y la satisfacción del cliente. Nuestra cartera diversa y en constante crecimiento demuestra nuestra capacidad para abordar desafíos únicos y entregar resultados sobresalientes en cada tarea emprendida.
          </p>
        </div>

      </div>
    </section>
  );
};

export default PortfolioPage;
