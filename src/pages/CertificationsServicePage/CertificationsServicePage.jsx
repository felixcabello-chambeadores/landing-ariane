import ServiceCatalogLayout from '../../components/ServiceCatalogLayout/ServiceCatalogLayout';
import { servicesData } from '../../data/servicesData';

const CertificationsServicePage = () => {
  const { title, introText, items } = servicesData.certificaciones;

  return (
    <ServiceCatalogLayout 
      title={title} 
      introText={introText} 
      items={items} 
    />
  );
};

export default CertificationsServicePage;
