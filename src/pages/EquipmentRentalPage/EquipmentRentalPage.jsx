import ServiceCatalogLayout from '../../components/ServiceCatalogLayout/ServiceCatalogLayout';
import { servicesData } from '../../data/servicesData';

const EquipmentRentalPage = () => {
  const { title, introText, items } = servicesData.arriendoEquipos;

  return (
    <ServiceCatalogLayout 
      title={title} 
      introText={introText} 
      items={items} 
    />
  );
};

export default EquipmentRentalPage;
