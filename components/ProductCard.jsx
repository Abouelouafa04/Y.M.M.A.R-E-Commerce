import React, { useState } from 'react';
import { Product } from '../types';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { Link } from 'react-router-dom';
import '../styles/CategoryCollections.css';
import '../styles/ProductCard.css';

/**
 * ProductCard Component
 * @param {Object} props
 * @param {Product} props.product - Product data
 */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [isAdding, setIsAdding] = useState(false);

  const isFav = isFavorite(product.id);
  const discount = product.id % 2 === 0 ? 0 : Math.floor(Math.random() * 20 + 5);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 1000);
  };

    return (
        <div className="product-card group flex flex-col h-full bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300">
            {/* Image Container - Top */}
            <div className="image-container relative overflow-hidden bg-gray-50 aspect-square flex items-center justify-center">
        
        {/* Discount Badge */}
        {discount > 0 && (
            <span className="absolute top-3 left-3 z-10 px-2 py-1 bg-red-500 text-white text-xs font-bold uppercase tracking-wider rounded">
                -{discount}%
            </span>
        )}

        {/* Wishlist Button */}
        <button 
            onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(product);
            }}
            className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 ${
                isFav 
                ? 'bg-white text-red-500 shadow-md' 
                : 'bg-white text-gray-400 hover:text-red-500'
            }`}
        >
            <Heart size={18} fill={isFav ? "currentColor" : "none"} strokeWidth={isFav ? 0 : 2} />
        </button>

                <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img
                    src={product.image}
                    alt={product.title}
                    className="product-image w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>
      </div>

              {/* Content - Bottom */}
              <div className="product-info flex flex-col p-4 gap-2">
        {/* Category */}
        <span className="category">
            {product.category}
        </span>

        {/* Rating Badge */}
        <div className="flex items-center gap-1 w-fit">
            <span className="rating-badge">
                <Star size={12} className="fill-amber-500 text-amber-500" />
                {product.rating}
            </span>
        </div>

        {/* Title */}
        <Link to={`/product/${product.id}`} className="block">
            <h3 className="line-clamp-2 group-hover:text-green-600 transition-colors">
                {product.title}
            </h3>
        </Link>

        {/* Price & Cart Button */}
        <div className="flex items-center justify-between pt-2 mt-auto">
            <div>
                <span className="price">
                    ${product.price.toFixed(2)}
                </span>
                {discount > 0 && (
                     <div className="text-xs text-gray-400 line-through">
                        ${(product.price * (1 + discount/100)).toFixed(2)}
                     </div>
                )}
            </div>
            
            <button 
                onClick={handleAddToCart}
                disabled={isAdding}
                className={`cart-button ${isAdding ? 'adding' : ''}`}
                title="Ajouter au panier"
            >
                {isAdding ? (
                    <span className="text-xs font-bold">OK</span>
                ) : (
                    <ShoppingCart size={18} />
                )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
