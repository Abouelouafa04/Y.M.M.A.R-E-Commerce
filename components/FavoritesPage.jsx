import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from './ProductCard';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const FavoritesPage = () => {
  const { favoriteItems } = useFavorites();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Retour à l'accueil
            </Link>
            <div className="flex items-center gap-4">
                <div className="p-3 bg-red-50 text-red-500 rounded-2xl">
                    <Heart size={32} strokeWidth={2} fill="currentColor" className="opacity-20" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-gray-900">Vos Favoris</h1>
                    <p className="text-gray-500 mt-1">
                        {favoriteItems.length} {favoriteItems.length > 1 ? 'articles sauvegardés' : 'article sauvegardé'}
                    </p>
                </div>
            </div>
        </div>

        {/* Content */}
        {favoriteItems.length > 0 ? (
          <div className="grid-list" role="list">
            {favoriteItems.map((product) => (
              <div key={product.id} className="product-item">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
            <div className="mx-auto w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <Heart size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre liste est vide</h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Sauvegardez les articles que vous aimez en cliquant sur l'icône cœur pour les retrouver facilement ici.
            </p>
            <Link 
                to="/" 
                className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-green-200"
            >
                <ShoppingBag size={18} />
                Commencer le shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
