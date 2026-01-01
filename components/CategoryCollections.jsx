import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/CategoryCollections.css';

const CATEGORY_META = [
  { key: 'smartphones,laptops,tablets', slug: 'Électronique', id: 'electronics' },
  { key: 'mens-shirts,womens-dresses,tops', slug: 'Vêtements', id: 'fashion' },
  { key: 'furniture,home-decoration,kitchen-accessories', slug: 'Maison', id: 'home' },
  { key: 'sports-accessories,mens-shoes', slug: 'Sports', id: 'sports' },
  { key: 'fragrances,skin-care,beauty', slug: 'Beauté', id: 'beauty' }
];

const CategoryCollections = ({ limit = 4 }) => {
  const [data, setData] = useState({});
  const [loading, setLoading] = useState({});

  useEffect(() => {
    CATEGORY_META.forEach(async (cat) => {
      setLoading((s) => ({ ...s, [cat.id]: true }));
      try {
        // fetch combined categories sequentially and dedupe
        const keys = cat.key.split(',');
        const promises = keys.map(k => fetch(`https://dummyjson.com/products/category/${k}`).then(r => r.json()).catch(() => ({ products: [] })) );
        const results = await Promise.all(promises);
        const products = results.flatMap(r => r.products || []).slice(0, limit);
        setData((s) => ({ ...s, [cat.id]: products }));
      } catch (err) {
        setData((s) => ({ ...s, [cat.id]: [] }));
      } finally {
        setLoading((s) => ({ ...s, [cat.id]: false }));
      }
    });
  }, [limit]);

  return (
    <div className="category-collections max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {CATEGORY_META.map((cat) => (
        <section className="collection" key={cat.id} id={cat.id}>
          <div className="collection-header">
            <div>
              <p className="collection-subtitle">COLLECTION TENDANCE</p>
              <h3 className="collection-title">{cat.slug}</h3>
            </div>
            <Link className="collection-cta" to={`/category/${cat.id}`}>
              Voir toute la collection <ArrowRight size={16} />
            </Link>
          </div>

          <div className="collection-grid">
            {loading[cat.id] ? (
              Array.from({ length: limit }).map((_, i) => (
                <div className="card-skeleton" key={i} />
              ))
            ) : (
              (data[cat.id] || []).map((p) => (
                <div className="collection-item" key={p.id}>
                  <ProductCard product={{
                    id: p.id,
                    title: p.title,
                    price: p.price,
                    image: p.thumbnail || (p.images && p.images[0]),
                    rating: p.rating || 4.0,
                    description: p.description
                  }} />
                </div>
              ))
            )}
          </div>
        </section>
      ))}
    </div>
  );
};

export default CategoryCollections;
