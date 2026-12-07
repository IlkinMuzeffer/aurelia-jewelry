'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

const navLinks = [
  { label: 'Главная', target: 'all', isTop: true },
  { label: 'Каталог', target: 'all' },
  { label: 'Кольца', target: 'Кольца' },
  { label: 'Серьги', target: 'Серьги' },
  { label: 'Ожерелья', target: 'Ожерелья' },
  { label: 'Браслеты', target: 'Браслеты' }
];

export default function Header({ onNavigate }) {
  const { cartCount, setDrawerOpen } = useCart();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (e, link) => {
    e.preventDefault();
    onNavigate(link.target);
    if (link.isTop) window.scrollTo({ top: 0, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner d-flex align-items-center justify-content-between">
        <div className="logo">
          АВРЕЛИЯ
          <span>ЮВЕЛИРНЫЙ ДОМ</span>
        </div>

        <nav className="d-none d-md-flex gap-4">
          {navLinks.map((link) => (
            <a key={link.label} href="#catalog" onClick={(e) => handleLink(e, link)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="d-flex align-items-center gap-3">
          <Link href="/account" className="btn-outline d-none d-sm-inline-block" style={{ padding: '9px 16px', fontSize: 13 }}>
            {user ? 'Кабинет' : 'Войти'}
          </Link>
          <button className="cart-btn" onClick={() => setDrawerOpen(true)}>
            Корзина
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          <button
            className={`burger-btn d-md-none ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-nav d-md-none ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <a key={link.label} href="#catalog" onClick={(e) => handleLink(e, link)}>
            {link.label}
          </a>
        ))}
        <Link href="/account" onClick={() => setMenuOpen(false)}>
          {user ? 'Кабинет' : 'Войти'}
        </Link>
      </div>
    </header>
  );
}
