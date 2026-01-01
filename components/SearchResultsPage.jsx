import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { Search } from 'lucide-react';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const SearchResultsPage = () => {
  const query = useQuery();
  const q = query.get('q') || '';
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchSearch = async () => {
      if (!q.trim()) {
        setProducts([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`);
        const data = await res.json();
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          title: p.title,
          price: p.price,
          category: p.category,
          image: p.thumbnail,
          rating: p.rating,
          reviews: p.reviews?.length || 0,
          description: p.description
        }));
        setProducts(mapped);
      } catch (err) {
        console.error('Search fetch failed', err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSearch();
  }, [q]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-gray-900">Résultats pour « {q} »</h1>
          <p className="text-gray-500 mt-2">{loading ? 'Recherche en cours …' : `${products.length} résultat(s)`}</p>
        </div>

        {loading ? (
          <div className="py-12 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid-list" role="list">
            {products.map(p => (
              <div key={p.id} className="product-item">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <Search size={32} className="text-gray-300" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-2">Aucun résultat</h3>
            <p className="text-gray-500 max-w-md mx-auto">Aucun produit trouvé pour votre recherche. Essayez un autre mot-clé.</p>
            <Link to="/" className="mt-8 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-green-600 transition-colors">Retour à l'accueil</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchResultsPage;
