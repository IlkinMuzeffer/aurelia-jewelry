export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid d-flex align-items-center">
        <div className="hero-text">
          <div className="hero-eyebrow">Коллекция «Тихий свет»</div>
          <h1 className="hero-title">
            Украшения, которые остаются <em>дольше слова</em>
          </h1>
          <p className="hero-sub">
            Каждое изделие собирается вручную из золота 585 пробы и камней, отобранных
            по одному. Мы делаем немного украшений — и делаем их основательно.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <a href="#catalog" className="btn-gold">Смотреть каталог</a>
            <a href="#catalog" className="btn-outline">О материалах</a>
          </div>
        </div>

        <div className="hero-visual">
          <svg width="280" height="280" viewBox="0 0 280 280" style={{ maxWidth: '100%' }}>
            <circle cx="140" cy="140" r="132" fill="none" stroke="rgba(184,149,90,0.35)" strokeWidth="1" />
            <circle cx="140" cy="140" r="104" fill="none" stroke="rgba(184,149,90,0.22)" strokeWidth="1" />
            <path d="M140 60 L200 120 L172 220 L108 220 L80 120 Z" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
            <path d="M140 60 L172 220" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
            <path d="M140 60 L108 220" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
            <path d="M80 120 L200 120" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
