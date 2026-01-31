import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Popup from './components/Popup';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Features from './pages/Features';
import Contact from './pages/Contact';

import { PopupProvider, usePopup } from './context/PopupContext';

const AppContent = () => {
  const { openPopup } = usePopup();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      openPopup();
    }, 3000); // Open after 3 seconds
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col font-sans text-secondary bg-gray-50">
      <Navbar />
      <Popup /> {/* Global Popup */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <PopupProvider>
        <AppContent />
      </PopupProvider>
    </Router>
  );
}

export default App;
