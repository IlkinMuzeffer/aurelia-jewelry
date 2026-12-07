'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { money } from '@/lib/format';
import { supabase } from '@/lib/supabaseClient';
import { useEscapeClose } from '@/lib/useEscapeClose';

const initialForm = { name: '', phone: '', city: '', address: '', payment: 'card' };

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const close = () => {
    setCheckoutOpen(false);
    setStep(1);
    setForm(initialForm);
    setError(false);
  };

  useEscapeClose(checkoutOpen, close);

  if (!checkoutOpen) return null;

  const goStep2 = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.city.trim() || !form.address.trim()) {
      setError(true);
      return;
    }
    setError(false);
    setStep(2);
  };

  const confirmOrder = async () => {
    setSubmitting(true);
    setSubmitError('');

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const headers = { 'Content-Type': 'application/json' };
      if (session?.access_token) {
        headers['Authorization'] = `Bearer ${session.access_token}`;
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          city: form.city,
          address: form.address,
          payment: form.payment,
          items: cartItems.map((i) => ({ id: i.id, name: i.name, qty: i.qty, price: i.price, qty: i.qty })),
          total: cartTotal
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Не удалось оформить заказ');
      }
      setOrderNumber('#' + data.orderId.slice(0, 8).toUpperCase());
      clearCart();
      setStep(4);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const payLabel = { card: 'Банковская карта', sbp: 'СБП', cash: 'Наличными при получении' }[form.payment];

  return (
    <div className="checkout-wrap open">
      <div className="checkout-box position-relative">
        <button className="icon-btn modal-close" onClick={close}>✕</button>

        <div className="steps-row d-flex gap-2">
          {[1, 2, 3].map((n) => (
            <div key={n} className={`step-dot ${n < step ? 'done' : n === step ? 'active' : ''}`} />
          ))}
        </div>

        {step === 1 && (
          <>
            <div className="step-label">Шаг 1 из 3</div>
            <h2 className="checkout-title">Контакты и доставка</h2>
            <div className="field-group">
              <label className="field-label">Имя и фамилия</label>
              <input
                className="field-input"
                placeholder="Анна Соколова"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Телефон</label>
              <input
                className="field-input"
                placeholder="+7 900 000-00-00"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="field-row d-flex gap-3">
              <div className="field-group flex-fill">
                <label className="field-label">Город</label>
                <input
                  className="field-input"
                  placeholder="Москва"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="field-group flex-fill">
                <label className="field-label">Адрес доставки</label>
                <input
                  className="field-input"
                  placeholder="ул. Тверская, 12"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>
            </div>
            {error && <p className="field-error d-block">Заполните все поля, чтобы продолжить.</p>}
            <div className="checkout-actions d-flex gap-3">
              <button className="btn-outline full-btn flex-fill" onClick={close}>Отмена</button>
              <button className="btn-gold full-btn flex-fill" onClick={goStep2}>Продолжить</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="step-label">Шаг 2 из 3</div>
            <h2 className="checkout-title">Способ оплаты</h2>
            <div className="pay-options d-flex flex-column gap-2">
              {[
                { id: 'card', title: 'Банковская карта', sub: 'Visa, Mastercard, МИР' },
                { id: 'sbp', title: 'СБП', sub: 'Оплата по QR-коду через банк' },
                { id: 'cash', title: 'Наличными при получении', sub: 'Курьеру или в шоуруме' }
              ].map((opt) => (
                <div
                  key={opt.id}
                  className={`pay-option d-flex align-items-center gap-3 ${form.payment === opt.id ? 'selected' : ''}`}
                  onClick={() => setForm({ ...form, payment: opt.id })}
                >
                  <div className="pay-radio" />
                  <div className="pay-option-text">
                    <b>{opt.title}</b>
                    <span>{opt.sub}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="checkout-actions d-flex gap-3">
              <button className="btn-outline full-btn flex-fill" onClick={() => setStep(1)}>Назад</button>
              <button className="btn-gold full-btn flex-fill" onClick={() => setStep(3)}>Продолжить</button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="step-label">Шаг 3 из 3</div>
            <h2 className="checkout-title">Проверьте заказ</h2>
            {cartItems.map((item) => (
              <div className="summary-line d-flex justify-content-between" key={item.id}>
                <span>{item.name} × {item.qty}</span>
                <span>{money(item.price * item.qty)}</span>
              </div>
            ))}
            <div className="summary-line d-flex justify-content-between">
              <span>Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className="summary-line total d-flex justify-content-between">
              <span>Итого</span>
              <span>{money(cartTotal)}</span>
            </div>
            <p className="order-meta">
              Получатель: {form.name}, {form.phone}<br />
              Адрес: {form.city}, {form.address}<br />
              Оплата: {payLabel}
            </p>
            {submitError && <p className="field-error">{submitError}</p>}
            <div className="checkout-actions d-flex gap-3">
              <button className="btn-outline full-btn flex-fill" onClick={() => setStep(2)}>Назад</button>
              <button className="btn-gold full-btn flex-fill" onClick={confirmOrder} disabled={submitting}>
                {submitting ? 'Отправка...' : 'Подтвердить заказ'}
              </button>
            </div>
          </>
        )}

        {step === 4 && (
          <div className="success-wrap text-center">
            <div className="success-mark mx-auto">✓</div>
            <h2 className="checkout-title text-center">Заказ принят</h2>
            <p className="order-caption">Номер вашего заказа</p>
            <div className="order-num">{orderNumber}</div>
            <p className="order-note">
              Мы отправили подтверждение на указанный телефон. Менеджер свяжется с вами для уточнения деталей доставки.
            </p>
            <button className="btn-gold full-btn" onClick={close}>Вернуться в каталог</button>
          </div>
        )}
      </div>
    </div>
  );
}
