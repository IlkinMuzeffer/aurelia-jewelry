'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export default function Header({ onNavigate }) {
  const { cartCount, setDrawerOpen } = useCart();
  const { user } = useAuth();

  return (
    <header className="site-header">
      <div className="container header-inner d-flex align-items-center justify-content-between">
        <div className="logo">
          АВРЕЛИЯ
          <span>ЮВЕЛИРНЫЙ ДОМ</span>
        </div>

        <nav className="d-none d-md-flex gap-4">
          <a href="#top" onClick={(e) => { e.preventDefault(); onNavigate('all'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Главная</a>
          <a href="#catalog" onClick={(e) => { e.preventDefault(); onNavigate('all'); }}>Каталог</a>
          <a href="#catalog" onClick={(e) => { e.preventDefault(); onNavigate('Кольца'); }}>Кольца</a>
          <a href="#catalog" onClick={(e) => { e.preventDefault(); onNavigate('Серьги'); }}>Серьги</a>
          <a href="#catalog" onClick={(e) => { e.preventDefault(); onNavigate('Ожерелья'); }}>Ожерелья</a>
        </nav>

        <div className="d-flex align-items-center gap-3">
          <Link href="/account" className="btn-outline" style={{ padding: '9px 16px', fontSize: 13 }}>
            {user ? 'Кабинет' : 'Войти'}
          </Link>
          <button className="cart-btn" onClick={() => setDrawerOpen(true)}>
            Корзина
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
