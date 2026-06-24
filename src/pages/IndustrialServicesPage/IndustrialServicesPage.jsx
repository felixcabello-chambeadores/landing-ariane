import ServiceCatalogLayout from '../../components/ServiceCatalogLayout/ServiceCatalogLayout';
import { servicesData } from '../../data/servicesData';

const IndustrialServicesPage = () => {
  const { title, introText, items } = servicesData.serviciosIndustriales;

  return (
    <ServiceCatalogLayout 
      title={title} 
      introText={introText} 
      items={items} 
    />
  );
};

export default IndustrialServicesPage;
