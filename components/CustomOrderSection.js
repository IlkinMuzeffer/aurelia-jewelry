const steps = [
  { n: '01', title: 'Эскиз', text: 'Обсуждаем форму, камень и бюджет на коротком созвоне или в переписке.' },
  { n: '02', title: '3D-модель', text: 'Показываем точную цифровую копию будущего изделия перед отливкой.' },
  { n: '03', title: 'Отливка и сборка', text: '5–7 дней ручной работы мастера в нашей мастерской.' },
  { n: '04', title: 'Примерка', text: 'Подгоняем размер на месте в Москве или присылаем с курьером.' }
];

export default function CustomOrderSection() {
  return (
    <section className="custom-order" id="custom-order">
      <div className="container custom-order-grid d-flex">
        <div className="custom-order-visual">
          <svg width="260" height="260" viewBox="0 0 260 260" style={{ maxWidth: '100%' }}>
            <circle cx="130" cy="150" r="54" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
            <path d="M130 96 L148 54 L112 54 Z" fill="none" stroke="#d9bd8d" strokeWidth="1.4" />
            <path d="M112 54 L130 96 L148 54" stroke="#d9bd8d" strokeWidth="0.8" opacity="0.6" />
            <path d="M40 150 L76 150 M184 150 L220 150" stroke="rgba(184,149,90,0.4)" strokeWidth="1" strokeDasharray="1 5" />
            <path d="M130 210 L130 232" stroke="rgba(184,149,90,0.4)" strokeWidth="1" strokeDasharray="1 5" />
            <text x="96" y="236" fill="#9c9284" fontSize="10" fontFamily="monospace">18.4 мм</text>
          </svg>
        </div>
        <div className="custom-order-text">
          <div className="hero-eyebrow">Авторский заказ</div>
          <h2 className="custom-order-title">Украшение, задуманное только для вас</h2>
          <p className="custom-order-sub">
            Если в каталоге нет того самого кольца — мы создадим его с нуля. Расскажите идею,
            а детали веса, камня и размера обсудим на консультации.
          </p>

          <div className="custom-steps">
            {steps.map((s) => (
              <div className="custom-step d-flex" key={s.n}>
                <div className="custom-step-n">{s.n}</div>
                <div>
                  <div className="custom-step-title">{s.title}</div>
                  <div className="custom-step-text">{s.text}</div>
                </div>
              </div>
            ))}
          </div>

          <a
            href="mailto:hello@aurelia-jewelry.ru?subject=Авторский заказ"
            className="btn-gold"
          >
            Обсудить идею
          </a>
        </div>
      </div>
    </section>
  );
}
