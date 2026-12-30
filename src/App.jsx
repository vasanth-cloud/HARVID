import React, { useEffect, useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Modal from './components/common/Modal';
import Toast from './components/common/Toast';
import Assistant from './assistant/Assistant';
import Hero from './components/public/Hero';
import Services from './components/public/Services';
import McpSection from './components/public/McpSection';
import SoftwareServices from './components/public/SoftwareServices';
import Process from './components/public/Process';
import Products from './components/public/Products';
import AboutUs from './components/public/AboutUs';
import Contact from './components/public/Contact';

function MainApp() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 7000);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const openModal = () => setIsQuoteModalOpen(true);

  return (
    <>
      <Navbar onOpenQuoteModal={openModal} />
      <main>
        <Hero onOpenQuoteModal={openModal} />
        <Services />
        <McpSection />
        <SoftwareServices />
        <Process />
        <Products />
        <AboutUs />
        <Contact onShowToast={setToastMessage} />
      </main>
      <Footer />
      <Modal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        onShowToast={setToastMessage}
      />
      <Assistant />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
