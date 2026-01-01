import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070',
    subtitle: 'Collection Printemps-Été 2024',
    title: 'Redéfinissez Votre Style',
    description: 'Découvrez les dernières tendances de la mode avec notre collection exclusive.',
    cta: 'Voir la Collection',
    align: 'left'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=2000',
    subtitle: 'Offres Spéciales High-Tech',
    title: 'La Technologie de Demain',
    description: 'Jusqu\'à -30% sur une sélection de smartphones et accessoires connectés.',
    cta: 'Découvrir les Offres',
    align: 'center'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=2000',
    subtitle: 'Maison & Décoration',
    title: 'Créez un Intérieur Unique',
    description: 'Des pièces design pour transformer votre espace de vie en un havre de paix.',
    cta: 'Inspiration Déco',
    align: 'right'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setIsAutoPlaying(false);
  };

  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-gray-900 group">
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={slide.image}
            alt={slide.title}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-linear ${
                index === currentSlide ? 'scale-110' : 'scale-100'
            }`}
          />

          <div className="absolute inset-0 z-20 flex items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div 
                className={`w-full ${
                    slide.align === 'left' ? 'text-left' : 
                    slide.align === 'right' ? 'text-right' : 'text-center'
                }`}
            >
              <div className={`transition-all duration-1000 delay-300 transform ${
                  index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}>
                  <span className="inline-block py-1 px-3 rounded-full bg-green-500/20 border border-green-500/30 text-green-300 text-sm font-bold tracking-wider uppercase mb-4 backdrop-blur-sm">
                    {slide.subtitle}
                  </span>
                  
                  <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tight drop-shadow-lg">
                    {slide.title}
                  </h2>
                  
                  <p className={`text-lg md:text-xl text-gray-200 mb-8 max-w-xl leading-relaxed drop-shadow-md ${
                     slide.align === 'center' ? 'mx-auto' : slide.align === 'right' ? 'ml-auto' : ''
                  }`}>
                    {slide.description}
                  </p>

                  <button className="bg-white text-gray-900 hover:bg-green-500 hover:text-white px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto md:mx-0 inline-flex">
                    {slide.cta}
                    <ArrowRight size={20} />
                  </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-gray-900 transition-all duration-300 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white hover:text-gray-900 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0"
      >
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => {
                setCurrentSlide(index);
                setIsAutoPlaying(false);
            }}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              index === currentSlide ? 'w-8 bg-green-500' : 'w-2 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
