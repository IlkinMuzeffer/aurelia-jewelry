import { products } from '@/data/products';
import ProductCard from './ProductCard';

export default function ProductGrid({ activeCategory }) {
  const list = activeCategory === 'Все' ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section className="container catalog">
      <div className="product-grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
