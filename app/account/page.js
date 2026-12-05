'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabaseClient';
import { money } from '@/lib/format';

export default function AccountPage() {
  const { user, loading, signIn, signUp, signOut } = useAuth();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadOrders = async () => {
    setOrdersLoading(true);
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (!error) setOrders(data || []);
    setOrdersLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setFormMessage('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const { error } = await signIn(email, password);
        if (error) throw error;
      } else {
        const { error } = await signUp(email, password);
        if (error) throw error;
        setFormMessage('Если требуется подтверждение — проверьте почту, затем войдите.');
      }
    } catch (err) {
      setFormError(err.message || 'Произошла ошибка');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div style={{ minHeight: '100vh', background: '#14110d' }} />;
  }

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#14110d' }}>
        <form onSubmit={handleSubmit} style={{ width: 340 }}>
          <Link href="/" style={{ display: 'block', marginBottom: 24, color: '#9c9284', fontSize: 13 }}>← Назад в каталог</Link>
          <h2 style={{ color: '#d9bd8d', marginBottom: 24, fontFamily: 'Georgia, serif' }}>
            {mode === 'login' ? 'Вход в личный кабинет' : 'Регистрация'}
          </h2>
          <div className="field-group">
            <label className="field-label">Email</label>
            <input
              type="email"
              className="field-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="field-group">
            <label className="field-label">Пароль</label>
            <input
              type="password"
              className="field-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>
          {formError && <p className="field-error">{formError}</p>}
          {formMessage && <p style={{ color: '#d9bd8d', fontSize: 13 }}>{formMessage}</p>}
          <button className="btn-gold full-btn" type="submit" disabled={submitting} style={{ marginTop: 8 }}>
            {submitting ? 'Подождите...' : mode === 'login' ? 'Войти' : 'Создать аккаунт'}
          </button>
          <p style={{ marginTop: 18, fontSize: 13, color: '#9c9284', textAlign: 'center' }}>
            {mode === 'login' ? (
              <>Нет аккаунта?{' '}
                <span style={{ color: '#d9bd8d', cursor: 'pointer' }} onClick={() => setMode('register')}>
                  Зарегистрироваться
                </span>
              </>
            ) : (
              <>Уже есть аккаунт?{' '}
                <span style={{ color: '#d9bd8d', cursor: 'pointer' }} onClick={() => setMode('login')}>
                  Войти
                </span>
              </>
            )}
          </p>
        </form>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#14110d', padding: '40px 24px', color: '#ece4d4' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Link href="/" style={{ display: 'block', marginBottom: 12, color: '#9c9284', fontSize: 13 }}>← Назад в каталог</Link>
            <h1 style={{ fontFamily: 'Georgia, serif', color: '#d9bd8d', margin: 0 }}>Личный кабинет</h1>
            <p style={{ color: '#9c9284', fontSize: 13, marginTop: 6 }}>{user.email}</p>
          </div>
          <button className="btn-outline" onClick={signOut} style={{ padding: '10px 20px', height: 'fit-content' }}>Выйти</button>
        </div>

        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 20, color: '#ece4d4', marginBottom: 16 }}>Мои заказы</h2>

        {ordersLoading ? (
          <p style={{ color: '#9c9284' }}>Загрузка...</p>
        ) : orders.length === 0 ? (
          <p style={{ color: '#9c9284' }}>У вас пока нет заказов.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {orders.map((o) => (
              <div key={o.id} style={{ border: '1px solid rgba(184,149,90,0.22)', padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13, color: '#9c9284' }}>
                  <span>{new Date(o.created_at).toLocaleString('ru-RU')}</span>
                  <span>Статус: {o.status}</span>
                </div>
                <div style={{ fontSize: 14, marginBottom: 8 }}>
                  {Array.isArray(o.items) ? o.items.map((it) => `${it.name} ×${it.qty}`).join(', ') : ''}
                </div>
                <div style={{ color: '#d9bd8d', fontFamily: 'Georgia, serif', fontSize: 18 }}>{money(o.total)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
