import React from 'react';

const BRANDS = [
  { name: 'Apple', logo: 'https://cdn.simpleicons.org/apple' },
  { name: 'Samsung', logo: 'https://cdn.simpleicons.org/samsung' },
  { name: 'Sony', logo: 'https://cdn.simpleicons.org/sony' },
  { name: 'Nike', logo: 'https://cdn.simpleicons.org/nike' },
  { name: 'Adidas', logo: 'https://cdn.simpleicons.org/adidas' },
  { name: 'Rolex', logo: 'https://cdn.simpleicons.org/rolex' },
  { name: 'HP', logo: 'https://cdn.simpleicons.org/hp' },
  { name: 'Dell', logo: 'https://cdn.simpleicons.org/dell' },
  { name: 'Canon', logo: 'https://cdn.simpleicons.org/canon' },
  { name: 'Tesla', logo: 'https://cdn.simpleicons.org/tesla' },
  { name: 'Gucci', logo: 'https://cdn.simpleicons.org/gucci' },
  { name: 'Louis Vuitton', logo: 'https://cdn.simpleicons.org/louisvuitton' },
];

const BrandSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative mb-12 text-center">
        <span className="text-green-600 font-bold tracking-wider uppercase text-xs bg-green-50 px-3 py-1 rounded-full">
          Partenaires Officiels
        </span>
        <h2 className="mt-4 text-4xl font-black text-gray-900 tracking-tight">
          Les plus grandes marques <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900">
            sont chez M.M.Y.A
          </span>
        </h2>
      </div>

      <div className="relative w-full overflow-hidden mask-linear-fade">
        <div className="flex gap-12 sm:gap-24 w-max animate-scroll-left hover:[animation-play-state:paused] py-8">
          {[...BRANDS, ...BRANDS].map((brand, index) => (
            <div 
              key={`${brand.name}-${index}`}
              className="flex items-center justify-center group"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 rounded-2xl flex items-center justify-center p-6 shadow-sm border border-gray-100 group-hover:scale-110 group-hover:shadow-lg group-hover:border-green-200 transition-all duration-300 cursor-pointer">
                <img 
                  src={brand.logo} 
                  alt={brand.name} 
                  className="w-full h-full object-contain filter grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
              <span className="sr-only">{brand.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-left {
          animation: scroll-left 40s linear infinite;
        }
        .mask-linear-fade {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
};

export default BrandSection;
