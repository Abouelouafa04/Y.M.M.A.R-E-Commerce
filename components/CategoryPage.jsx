import React, { useEffect, useState } from 'react';
import '../styles/CategoryPage.css';
import { useParams } from 'react-router-dom';
import ProductCard from './ProductCard';
import { 
    ChevronDown, 
    Zap, 
    Search, 
    Shirt, 
    Home, 
    Sparkles, 
    Activity
} from 'lucide-react';

// Map of internal slugs to DummyJSON API categories
const CATEGORY_MAP = {
  electronics: ['smartphones', 'laptops', 'tablets', 'mobile-accessories'],
  fashion: ['mens-shirts', 'mens-shoes', 'womens-dresses', 'womens-shoes', 'womens-bags', 'tops'],
  home: ['furniture', 'home-decoration', 'kitchen-accessories'],
  sports: ['sports-accessories', 'mens-shoes', 'sunglasses', 'mens-watches', 'mens-shirts'],
  beauty: ['beauty', 'skin-care', 'fragrances'],
};

const CATEGORY_CONFIG = {
    electronics: {
        title: 'Électronique & Innovation',
        heroDescription: 'Explorez notre sélection premium. Des produits innovants choisis pour leur qualité exceptionnelle et leur performance.',
        advisorText: "",
        icon: Zap,
        bannerImage: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=2000',
        overlayColor: 'from-blue-900/90 to-black/80',
        accentColor: 'text-blue-400'
    },
    fashion: {
        title: 'Mode & Élégance',
        heroDescription: 'Une collection audacieuse pour affirmer votre style. Découvrez les pièces incontournables de la saison.',
        advisorText: "",
        icon: Shirt,
        bannerImage: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000',
        overlayColor: 'from-rose-900/90 to-gray-900/80',
        accentColor: 'text-rose-300'
    },
    home: {
        title: 'Maison & Art de Vivre',
        heroDescription: 'Transformez votre intérieur. Des objets design et fonctionnels pour créer un espace qui vous ressemble.',
        advisorText: "",
        icon: Home,
        bannerImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000',
        overlayColor: 'from-emerald-900/90 to-gray-900/80',
        accentColor: 'text-emerald-300'
    },
    sports: {
        title: 'Sports & Performance',
        heroDescription: 'Équipez-vous comme un pro. Matériel technique, vêtements respirants et accessoires pour repousser vos limites.',
        advisorText: "",
        icon: Activity,
        bannerImage: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=2000',
        overlayColor: 'from-cyan-900/90 to-slate-900/80',
        accentColor: 'text-cyan-400'
    },
    beauty: {
        title: 'Beauté & Bien-être',
        heroDescription: 'Révélez votre éclat. Une gamme de soins experts pour sublimer votre beauté naturelle.',
        advisorText: "",
        icon: Sparkles,
        bannerImage: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=2000',
        overlayColor: 'from-pink-900/90 to-gray-900/80',
        accentColor: 'text-pink-300'
    }
};

const CategoryPage = () => {
  const { slug } = useParams();
  const currentSlug = slug || 'electronics';
  const config = CATEGORY_CONFIG[currentSlug] || CATEGORY_CONFIG.electronics;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      
      const targetCategories = CATEGORY_MAP[currentSlug] || [];
      let allProducts = [];

      try {
        const promises = targetCategories.map(cat => 
          fetch(`https://dummyjson.com/products/category/${cat}`).then(res => res.json())
        );
        
        const results = await Promise.all(promises);
        
        results.forEach(data => {
          if (data.products) {
            const mapped = data.products.map((p) => ({
              id: p.id,
              title: p.title,
              price: p.price,
              category: p.category,
              image: p.thumbnail,
              rating: p.rating,
              reviews: p.reviews?.length || 50,
              description: p.description
            }));
            allProducts = [...allProducts, ...mapped];
          }
        });

        allProducts.sort(() => Math.random() - 0.5);
        setProducts(allProducts);
      } catch (error) {
        console.error("Failed to fetch category data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryProducts();
  }, [currentSlug]);

  const filteredProducts = products
    .filter(p => filterCategory === 'all' || p.category === filterCategory)
    .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return 0;
    });

  const availableSubCategories = Array.from(new Set(products.map(p => p.category)));

  return (
    <div className="min-h-screen bg-white">
      {/* Immersive Banner Section */}
      <div className="relative h-[400px] lg:h-[500px] w-full overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img 
                src={config.bannerImage} 
                alt={config.title} 
                className="w-full h-full object-cover animate-pulse-slow"
            />
            <div className={`absolute inset-0 bg-gradient-to-r ${config.overlayColor} mix-blend-multiply`}></div>
            <div className="absolute inset-0 bg-black/30"></div> 
        </div>

        {/* Content */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <div className="animate-fade-in-up">
                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-wider mb-6 w-fit`}>
                    <config.icon size={14} />
                    {currentSlug}
                </span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-xl max-w-4xl leading-tight">
                    {config.title}
                </h1>
                <p className="text-lg md:text-xl text-gray-100 max-w-2xl font-medium leading-relaxed drop-shadow-md border-l-4 border-white/50 pl-6">
                    {config.heroDescription}
                </p>
            </div>
        </div>
      </div>

      {/* Professional Product Section */}
      <section className="w-full bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            
            {/* Professional Toolbar (Static Position for Stability) */}
            <div className="relative z-30 mb-8 -mx-4 sm:mx-0 px-4 sm:px-0 py-2">
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 p-2 sm:p-3 flex flex-col md:flex-row items-center justify-between gap-4 ring-1 ring-black/5">
                    
                    {/* Filter Pills - Modern & Scrollable */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto mask-linear-fade">
                        <button 
                            onClick={() => setFilterCategory('all')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${filterCategory === 'all' ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' : 'bg-transparent text-gray-600 hover:bg-gray-50'}`}
                        >
                            Tout voir
                        </button>
                        {availableSubCategories.map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap capitalize transition-all ${filterCategory === cat ? 'bg-gray-900 text-white shadow-lg shadow-gray-200' : 'bg-transparent text-gray-600 hover:bg-gray-50'}`}
                            >
                                {cat.replace('-', ' ')}
                            </button>
                        ))}
                    </div>

                    {/* Right Controls */}
                    <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-gray-100 pt-3 md:pt-0">
                         <span className="text-xs font-bold text-gray-400 uppercase tracking-wider hidden sm:inline-block">
                            {filteredProducts.length} RÉSULTATS
                        </span>
                        
                        <div className="flex items-center gap-2">
                            <div className="relative group">
                                <select 
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="appearance-none pl-4 pr-10 py-2 rounded-lg border-0 bg-gray-50 text-sm font-bold text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-0 cursor-pointer transition-colors min-w-[160px]"
                                >
                                    <option value="popular">Recommandés</option>
                                    <option value="price-asc">Prix croissant</option>
                                    <option value="price-desc">Prix décroissant</option>
                                    <option value="rating">Mieux notés</option>
                                </select>
                                <ChevronDown className="absolute right-3 top-2.5 text-gray-500 pointer-events-none" size={14} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Product Grid - Standard professional grid */}
            {loading ? (
                <div className="horizontal-list skeleton-list">
                    {[...Array(8)].map((_, i) => (
                        <div key={i} className="product-item animate-pulse">
                            <div className="bg-gray-100 rounded-2xl w-full h-40"></div>
                            <div className="h-4 bg-gray-100 rounded w-3/4 mt-3"></div>
                        </div>
                    ))}
                </div>
            ) : filteredProducts.length > 0 ? (
                <div className="grid-list" role="list">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="product-item">
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <Search size={32} className="text-gray-300" />
                    </div>
                    <h3 className="text-2xl font-black text-gray-900 mb-2">Aucun produit trouvé</h3>
                    <p className="text-gray-500 max-w-md mx-auto">
                        Nous n'avons pas trouvé de produits correspondant à vos filtres. Essayez de réinitialiser la sélection.
                    </p>
                    <button 
                        onClick={() => setFilterCategory('all')}
                        className="mt-8 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors"
                    >
                        Réinitialiser les filtres
                    </button>
                </div>
            )}
            
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;