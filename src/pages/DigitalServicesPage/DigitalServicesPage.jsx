import ServiceCatalogLayout from '../../components/ServiceCatalogLayout/ServiceCatalogLayout';
import { servicesData } from '../../data/servicesData';

const DigitalServicesPage = () => {
  const { title, introText, items } = servicesData.serviciosDigitales;

  return (
    <ServiceCatalogLayout 
      title={title} 
      introText={introText} 
      items={items} 
    />
  );
};

export default DigitalServicesPage;
