'use client';

import { useState, useEffect } from 'react';
import { money } from '@/lib/format';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const saved = sessionStorage.getItem('admin_password');
    if (saved) {
      setPassword(saved);
      loadOrders(saved);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadOrders = async (pwd) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/orders', {
        headers: { 'x-admin-password': pwd }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ошибка загрузки');
      setOrders(data.orders);
      setAuthed(true);
      sessionStorage.setItem('admin_password', pwd);
    } catch (err) {
      setError(err.message);
      setAuthed(false);
      sessionStorage.removeItem('admin_password');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    loadOrders(password);
  };

  const logout = () => {
    sessionStorage.removeItem('admin_password');
    setAuthed(false);
    setPassword('');
    setOrders([]);
  };

  if (!authed) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0d0b09' }}>
        <form onSubmit={handleSubmit} style={{ width: 320 }}>
          <h2 style={{ color: '#e8c993', marginBottom: 20, fontFamily: 'serif' }}>Вход в админ-панель</h2>
          <input
            type="password"
            className="field-input"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', marginBottom: 12 }}
          />
          {error && <p className="field-error">{error}</p>}
          <button className="btn-gold full-btn" type="submit" disabled={loading}>
            {loading ? 'Проверка...' : 'Войти'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0d0b09', padding: '40px 24px', color: '#f2ece2' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'serif', color: '#e8c993', margin: 0 }}>Заказы ({orders.length})</h1>
        <button className="btn-outline" onClick={logout} style={{ padding: '8px 16px' }}>Выйти</button>
      </div>
      {orders.length === 0 ? (
        <p>Пока нет заказов.</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #3a322a', textAlign: 'left' }}>
                <th style={{ padding: 10 }}>Дата</th>
                <th style={{ padding: 10 }}>Клиент</th>
                <th style={{ padding: 10 }}>Телефон</th>
                <th style={{ padding: 10 }}>Город / адрес</th>
                <th style={{ padding: 10 }}>Оплата</th>
                <th style={{ padding: 10 }}>Товары</th>
                <th style={{ padding: 10 }}>Сумма</th>
                <th style={{ padding: 10 }}>Статус</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} style={{ borderBottom: '1px solid #241f1a' }}>
                  <td style={{ padding: 10 }}>{new Date(o.created_at).toLocaleString('ru-RU')}</td>
                  <td style={{ padding: 10 }}>{o.customer_name}</td>
                  <td style={{ padding: 10 }}>{o.phone}</td>
                  <td style={{ padding: 10 }}>{o.city}, {o.address}</td>
                  <td style={{ padding: 10 }}>{o.payment_method}</td>
                  <td style={{ padding: 10 }}>
                    {Array.isArray(o.items) ? o.items.map((it) => `${it.name} ×${it.qty}`).join(', ') : ''}
                  </td>
                  <td style={{ padding: 10 }}>{money(o.total)}</td>
                  <td style={{ padding: 10 }}>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
