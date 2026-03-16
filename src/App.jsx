import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturedStylesSection from './components/FeaturedStylesSection';
import LatestCollectionSection from './components/LatestCollectionSection';
import AboutSection from './components/AboutSection';
import StyleGallerySection from './components/StyleGallerySection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import BackToTop from './components/BackToTop';
import CartDrawer from './components/CartDrawer';

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="bg-white">
      <Navbar onCartOpen={() => setCartOpen(true)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <main className="pt-16">
        <HeroSection />
        <FeaturedStylesSection />
        <LatestCollectionSection />
        <AboutSection />
        <StyleGallerySection />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
