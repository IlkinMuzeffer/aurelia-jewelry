'use client';

import ProductImage from './ProductImage';
import { money } from '@/lib/format';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, setQuickViewProduct } = useCart();

  return (
    <div className="card-item" onClick={() => setQuickViewProduct(product)}>
      <div className="card-media">
        <ProductImage src={product.image} alt={product.name} accent={product.accent} />
      </div>
      <div className="product-body">
        <div className="card-cat">{product.category}</div>
        <h3 className="card-name">{product.name}</h3>
        <p className="card-material">{product.material}</p>
        <div className="card-foot d-flex align-items-center justify-content-between">
          <span className="card-price">{money(product.price)}</span>
          <button
            className="card-add"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, 1);
            }}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
