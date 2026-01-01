import React from 'react';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';

/**
 * @typedef {Object} CategorySectionProps
 * @property {string} title - Section title
 * @property {string} subtitle - Section subtitle
 * @property {Array} products - Array of products to display
 * @property {string} [bgColor="bg-white"] - Background color class
 * @property {string} id - Section ID
 * @property {function} [onViewAll] - Callback for view all button
 */

const CategorySection = ({ 
  title, 
  subtitle, 
  products, 
  bgColor = "bg-white",
  id,
  onViewAll
}) => {
  if (!products || products.length === 0) return null;

  return (
    <section id={id} className={`py-24 ${bgColor}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-green-600 font-bold tracking-wider uppercase text-xs mb-2 block">
              {subtitle}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
              {title}
            </h2>
            <div className="h-1.5 w-20 bg-green-500 mt-4 rounded-full"></div>
          </div>

          <button 
            onClick={onViewAll}
            className="hidden md:flex group items-center gap-2 text-sm font-bold text-gray-900 hover:text-green-600 transition-colors"
          >
            Voir toute la collection
            <div className="w-8 h-8 rounded-full bg-gray-100 group-hover:bg-green-100 flex items-center justify-center transition-colors">
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.slice(0, 4).map((product) => (
            <div key={product.id} className="h-full">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
            <button className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                Explorer {title}
                <ArrowRight size={18} />
            </button>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
