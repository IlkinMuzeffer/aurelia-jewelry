import { categories } from '@/data/products';

export default function CategoryFilter({ active, onChange }) {
  return (
    <section className="container cats" id="catalog">
      <div className="cats-row d-flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`cat-chip ${active === cat ? 'active' : ''}`}
            onClick={() => onChange(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}
