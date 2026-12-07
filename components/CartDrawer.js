'use client';

import { useCart } from '@/context/CartContext';
import { money } from '@/lib/format';
import ProductImage from './ProductImage';
import { useEscapeClose } from '@/lib/useEscapeClose';

export default function CartDrawer() {
  const {
    drawerOpen,
    setDrawerOpen,
    cartItems,
    cartTotal,
    changeQty,
    removeFromCart,
    setCheckoutOpen
  } = useCart();

  useEscapeClose(drawerOpen, () => setDrawerOpen(false));

  if (!drawerOpen) return null;

  return (
    <>
      <div className="overlay open" onClick={() => setDrawerOpen(false)} />
      <div className="drawer open">
        <div className="drawer-head d-flex align-items-center justify-content-between">
          <h3>Корзина</h3>
          <button className="icon-btn" onClick={() => setDrawerOpen(false)}>✕</button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">Корзина пока пуста.<br />Загляните в каталог.</div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item d-flex" key={item.id}>
                <div className="cart-item-media">
                  <ProductImage src={item.image} alt={item.name} accent={item.accent} />
                </div>
                <div className="cart-item-info">
                  <p className="cart-item-name">{item.name}</p>
                  <p className="cart-item-mat">{item.material}</p>
                  <div className="qty-row d-flex align-items-center gap-2">
                    <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                    <span className="cart-item-remove" onClick={() => removeFromCart(item.id)}>Удалить</span>
                  </div>
                </div>
                <div className="cart-item-price">{money(item.price * item.qty)}</div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-foot">
            <div className="subtotal-row d-flex justify-content-between">
              <span>Сумма</span>
              <span>{money(cartTotal)}</span>
            </div>
            <button
              className="btn-gold full-btn"
              onClick={() => {
                setDrawerOpen(false);
                setCheckoutOpen(true);
              }}
            >
              Оформить заказ
            </button>
          </div>
        )}
      </div>
    </>
  );
}
