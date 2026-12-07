'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { money } from '@/lib/format';
import ProductImage from './ProductImage';
import { useEscapeClose } from '@/lib/useEscapeClose';

export default function ProductModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, setDrawerOpen } = useCart();
  const [qty, setQty] = useState(1);

  const close = () => {
    setQuickViewProduct(null);
    setQty(1);
  };

  useEscapeClose(!!quickViewProduct, close);

  if (!quickViewProduct) return null;
  const p = quickViewProduct;

  return (
    <>
      <div className="overlay open" onClick={close} />
      <div className="aur-modal-wrap">
        <div className="aur-modal">
          <div className="aur-modal-media">
            <ProductImage src={p.image} alt={p.name} accent={p.accent} />
          </div>
          <div className="aur-modal-info position-relative">
            <button className="icon-btn aur-modal-close" onClick={close}>✕</button>
            <div className="aur-modal-cat">{p.category}</div>
            <h2 className="aur-modal-name">{p.name}</h2>
            <div className="aur-modal-price">{money(p.price)}</div>
            <p className="aur-modal-desc">{p.desc}</p>
            <div className="aur-modal-meta">
              <div className="d-flex justify-content-between"><span>Материал</span><span>{p.material}</span></div>
              <div className="d-flex justify-content-between"><span>Доставка</span><span>2–4 дня по России</span></div>
              <div className="d-flex justify-content-between"><span>Гарантия</span><span>12 месяцев</span></div>
            </div>
            <div className="aur-modal-qty d-flex align-items-center gap-3">
              <span className="qty-caption">Количество</span>
              <div className="qty-row d-flex align-items-center gap-2">
                <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span className="qty-val">{qty}</span>
                <button className="qty-btn" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
            </div>
            <button
              className="btn-gold full-btn"
              onClick={() => {
                addToCart(p.id, qty);
                close();
                setDrawerOpen(true);
              }}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
