import React from 'react';
import { ArrowRight, Smartphone, Shirt, Home, Sparkles, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import electronique from './photos/electronique.jpg';
import vetements from './photos/vetement.jpg';
import sports from './photos/sports.jpg';
import maison from './photos/maison.jpg';
import beaute from './photos/Beaute.jpg';
const CATEGORIES = [
  {
    id: 'electronics',
    title: 'Électronique',
    subtitle: 'High-Tech',
    image: electronique,
    icon: Smartphone,
  },
  {
    id: 'fashion',
    title: 'Vêtements',
    subtitle: 'Tendances',
    image: vetements,
    icon: Shirt,
  },
  {
    id: 'sports',
    title: 'Sports',
    subtitle: 'Performance',
    image: sports,
    icon: Activity,
  },
  {
    id: 'home',
    title: 'Maison',
    subtitle: 'Déco',
    image: maison,
    icon: Home,
  },
  {
    id: 'beauty',
    title: 'Beauté',
    subtitle: 'Bien-être',
    image: beaute,
    icon: Sparkles,
  }
];

const CategoryShowcase = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 tracking-tight mb-4">
                Explorez par Univers
            </h2>
            <div className="h-1 w-24 bg-green-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                Trouvez exactement ce que vous cherchez parmi nos départements spécialisés.
            </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-12 md:gap-x-12 lg:gap-x-16">
          {CATEGORIES.map((category) => (
            <Link
              key={category.id}
              to={`/category/${category.id}`}
              className="group cursor-pointer flex flex-col items-center"
            >
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full p-[3px] bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-green-400 group-hover:to-emerald-600 transition-all duration-500 shadow-xl group-hover:shadow-2xl group-hover:shadow-green-200/50">
                
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-white relative bg-white isolate">
                    <img 
                        src={category.image} 
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ArrowRight className="text-white w-8 h-8 transform -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                </div>

                <div className="absolute bottom-0 right-0 bg-white p-2.5 rounded-full shadow-lg border border-gray-50 text-gray-700 group-hover:text-green-600 group-hover:scale-110 transition-all duration-300 z-20">
                    <category.icon size={18} strokeWidth={2.5} />
                </div>
              </div>

              <div className="mt-6 text-center space-y-1">
                <h3 className="text-base md:text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                    {category.title}
                </h3>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transform -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                   {category.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
