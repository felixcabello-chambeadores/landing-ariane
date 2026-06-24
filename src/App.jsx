import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'

import Home from './pages/Home/Home'
import ClientsPage from './pages/ClientsPage/ClientsPage'
import IsoCertification from './pages/IsoCertification/IsoCertification'
import IntegratedPolicy from './pages/IntegratedPolicy/IntegratedPolicy'
import ContactPage from './pages/ContactPage/ContactPage'
import NewsPage from './pages/NewsPage/NewsPage'
import NewsDetailPage from './pages/NewsDetailPage/NewsDetailPage'
import PortfolioPage from './pages/PortfolioPage/PortfolioPage'
import EquipmentRentalPage from './pages/EquipmentRentalPage/EquipmentRentalPage'
import CertificationsServicePage from './pages/CertificationsServicePage/CertificationsServicePage'
import DigitalServicesPage from './pages/DigitalServicesPage/DigitalServicesPage'
import IndustrialServicesPage from './pages/IndustrialServicesPage/IndustrialServicesPage'

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clientes" element={<ClientsPage />} />
          <Route path="/certificacion" element={<IsoCertification />} />
          <Route path="/politica" element={<IntegratedPolicy />} />
          <Route path="/contacto" element={<ContactPage />} />
          <Route path="/noticias" element={<NewsPage />} />
          <Route path="/noticia/:id" element={<NewsDetailPage />} />
          <Route path="/nuestro-trabajo" element={<PortfolioPage />} />
          <Route path="/arriendo-equipos" element={<EquipmentRentalPage />} />
          <Route path="/servicio-certificaciones" element={<CertificationsServicePage />} />
          <Route path="/servicios-digitales" element={<DigitalServicesPage />} />
          <Route path="/servicios-industriales" element={<IndustrialServicesPage />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
