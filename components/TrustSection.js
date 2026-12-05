const stats = [
  { num: '2014', label: 'Год основания дома' },
  { num: '100%', label: 'Ручная сборка каждого изделия' },
  { num: '12 мес', label: 'Гарантия на каждое украшение' },
  { num: '5–7 дней', label: 'Срок авторского заказа' }
];

export default function TrustSection() {
  return (
    <section className="trust">
      <div className="container trust-grid">
        {stats.map((s, i) => (
          <div className="trust-item" key={i}>
            <div className="trust-num">{s.num}</div>
            <div className="trust-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
