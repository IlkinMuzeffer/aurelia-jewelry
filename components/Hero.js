'use client';

import { useState, useEffect, useRef } from 'react';

const slides = [
  {
    eyebrow: 'Коллекция «Тихий свет»',
    title: 'Украшения, которые остаются дольше слова',
    sub: 'Каждое изделие собирается вручную из золота 585 пробы и камней, отобранных по одному. Мы делаем немного украшений — и делаем их основательно.',
    primary: { label: 'Смотреть каталог', href: '#catalog' },
    secondary: { label: 'О материалах', href: '#catalog' },
    visual: (
      <svg width="280" height="280" viewBox="0 0 280 280" style={{ maxWidth: '100%' }}>
        <circle cx="140" cy="140" r="132" fill="none" stroke="rgba(184,149,90,0.35)" strokeWidth="1" />
        <circle cx="140" cy="140" r="104" fill="none" stroke="rgba(184,149,90,0.22)" strokeWidth="1" />
        <path d="M140 60 L200 120 L172 220 L108 220 L80 120 Z" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
        <path d="M140 60 L172 220 M140 60 L108 220 M80 120 L200 120" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
      </svg>
    )
  },
  {
    eyebrow: 'Авторский заказ',
    title: 'Украшение, задуманное только для вас',
    sub: 'Если в каталоге нет того самого кольца — мы создадим его с нуля: от эскиза до готового изделия, вместе с вами на каждом шаге.',
    primary: { label: 'Обсудить идею', href: '#custom-order' },
    secondary: { label: 'Как это работает', href: '#custom-order' },
    visual: (
      <svg width="280" height="280" viewBox="0 0 280 280" style={{ maxWidth: '100%' }}>
        <circle cx="140" cy="168" r="58" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
        <path d="M140 110 L160 64 L120 64 Z" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
        <path d="M120 64 L140 110 L160 64" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
        <path d="M82 168 L60 168 M220 168 L198 168 M140 226 L140 248" stroke="rgba(184,149,90,0.45)" strokeWidth="1" strokeDasharray="2 4" />
      </svg>
    )
  },
  {
    eyebrow: 'Подарочные сертификаты',
    title: 'Подарок, который выбирают вместе',
    sub: 'Не уверены в размере или камне? Сертификат «Аврелии» позволяет получателю выбрать украшение самому — в бутике или на сайте.',
    primary: { label: 'О сертификатах', href: '#catalog' },
    secondary: { label: 'Смотреть каталог', href: '#catalog' },
    visual: (
      <svg width="280" height="280" viewBox="0 0 280 280" style={{ maxWidth: '100%' }}>
        <rect x="56" y="96" width="168" height="110" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
        <path d="M56 96 L140 150 L224 96" fill="none" stroke="#d9bd8d" strokeWidth="1" opacity="0.7" />
        <circle cx="140" cy="76" r="14" fill="none" stroke="rgba(184,149,90,0.5)" strokeWidth="1" />
      </svg>
    )
  }
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (i) => {
    setActive(i);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((n) => (n + 1) % slides.length);
    }, 7000);
  };

  const slide = slides[active];

  return (
    <section className="hero" id="top">
      <div className="container hero-grid d-flex align-items-center">
        <div className="hero-text" key={active}>
          <div className="hero-eyebrow">{slide.eyebrow}</div>
          <h1 className="hero-title">{slide.title}</h1>
          <p className="hero-sub">{slide.sub}</p>
          <div className="d-flex gap-3 flex-wrap">
            <a href={slide.primary.href} className="btn-gold">{slide.primary.label}</a>
            <a href={slide.secondary.href} className="btn-outline">{slide.secondary.label}</a>
          </div>
        </div>

        <div className="hero-visual" key={`visual-${active}`}>
          {slide.visual}
        </div>
      </div>

      <div className="hero-progress container">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-progress-track ${i === active ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Слайд ${i + 1}`}
          >
            <span className="hero-progress-fill" style={{ animationPlayState: i === active ? 'running' : 'paused' }} />
          </button>
        ))}
      </div>
    </section>
  );
}
