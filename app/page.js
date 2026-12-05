'use client';

import { useState } from 'react';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TrustSection from '@/components/TrustSection';
import CategoryFilter from '@/components/CategoryFilter';
import ProductGrid from '@/components/ProductGrid';
import CustomOrderSection from '@/components/CustomOrderSection';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ProductModal from '@/components/ProductModal';
import CheckoutModal from '@/components/CheckoutModal';

function StoreContent() {
  const [activeCategory, setActiveCategory] = useState('Все');

  const handleNavigate = (cat) => {
    setActiveCategory(cat === 'all' ? 'Все' : cat);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Header onNavigate={handleNavigate} />
      <Hero />
      <TrustSection />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      <ProductGrid activeCategory={activeCategory} />
      <CustomOrderSection />
      <Footer />
      <CartDrawer />
      <ProductModal />
      <CheckoutModal />
    </>
  );
}

export default function Home() {
  return (
    <CartProvider>
      <StoreContent />
    </CartProvider>
  );
}
