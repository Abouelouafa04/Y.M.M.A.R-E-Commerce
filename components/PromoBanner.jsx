import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PromoBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden min-h-[450px] flex items-center shadow-2xl group cursor-default">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=2000" 
              alt="Exclusive Promotion" 
              className="w-full h-full object-cover transition-transform duration-[2s] ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>

          <div className="relative z-10 p-8 md:p-16 max-w-3xl w-full">
            
            <h2 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-6 drop-shadow-xl tracking-tight">
              L'élégance n'attend pas.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-white to-green-100">
                Sublimez votre style.
              </span>
            </h2>
            
            <p className="text-lg text-gray-200 mb-10 font-medium leading-relaxed max-w-xl">
              Rejoignez l'élite de nos clients et profitez d'une expérience shopping sans compromis. Qualité premium, design unique et service d'exception.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <button 
                onClick={() => navigate('/category/fashion')}
                className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold text-lg hover:bg-green-500 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-green-500/50 flex items-center justify-center gap-3 transform active:scale-95"
              >
                <ShoppingBag size={20} />
                Commencer le Shopping
              </button>
              
            </div>
          </div>

          <div className="absolute right-0 bottom-0 p-20 hidden lg:block opacity-20 pointer-events-none">
             <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <path fill="#22c55e" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.2,-19.2,95.8,-5.2C93.5,8.9,82,22.1,70.6,33.1C59.1,44.1,47.7,52.9,35.6,60.5C23.5,68.1,10.8,74.5,-1.3,76.8C-13.4,79.1,-25.6,77.3,-36.3,71.5C-47,65.7,-56.2,55.9,-64.5,44.8C-72.8,33.7,-80.2,21.3,-82.4,8C-84.6,-5.3,-81.6,-19.5,-73.9,-31.2C-66.2,-42.9,-53.8,-52.1,-41.2,-59.9C-28.6,-67.7,-15.8,-74.1,-0.8,-72.7L14.2,-71.3Z" transform="translate(100 100)" />
             </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
