import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { Star, ShoppingCart, Heart, ArrowLeft, Truck, ShieldCheck, RefreshCw, Share2, Package } from 'lucide-react';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();
        setProduct(data);
        setSelectedImage(data.thumbnail);
        window.scrollTo(0, 0);
      } catch (error) {
        console.error("Error fetching product details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h2>
          <Link to="/" className="text-green-600 hover:underline">Retour à l'accueil</Link>
        </div>
      </div>
    );
  }

  // Transform raw data to match our internal Product interface for context usage
  const cartProduct = {
      id: product.id,
      title: product.title,
      price: product.price,
      category: product.category,
      image: product.thumbnail,
      rating: product.rating,
      reviews: product.reviews?.length || 0,
      description: product.description
  };

  const isFav = isFavorite(product.id);
  const discountPrice = (product.price * 100 / (100 - product.discountPercentage)).toFixed(2);

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Breadcrumb */}
      <nav className="border-b border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center text-sm text-gray-500">
            <Link to="/" className="hover:text-green-600 transition-colors">Accueil</Link>
            <span className="mx-2">/</span>
            <Link to={`/category/${product.category}`} className="hover:text-green-600 transition-colors capitalize">
                {product.category.replace('-', ' ')}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium truncate max-w-[200px]">{product.title}</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16">
          
          {/* Image Gallery */}
          <div className="space-y-6">
            <div className="aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 relative group">
              <img 
                src={selectedImage} 
                alt={product.title} 
                className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
              {product.discountPercentage > 0 && (
                <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  -{Math.round(product.discountPercentage)}%
                </span>
              )}
            </div>
            
            {/* Thumbnails */}
            <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
              {product.images?.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-xl border-2 overflow-hidden bg-gray-50 ${selectedImage === img ? 'border-green-500 ring-2 ring-green-100' : 'border-transparent hover:border-gray-300'}`}
                >
                  <img src={img} alt={`View ${idx}`} className="w-full h-full object-cover mix-blend-multiply" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 lg:mt-0">
            <div className="mb-6">
               <div className="flex items-center justify-between mb-2">
                    <span className="text-green-600 font-bold tracking-wider uppercase text-xs bg-green-50 px-3 py-1 rounded-full">
                        {product.brand || product.category}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600 transition-colors">
                        <Share2 size={20} />
                    </button>
               </div>
               
              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">
                {product.title}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md">
                  <Star className="fill-amber-400 text-amber-400" size={16} />
                  <span className="font-bold text-amber-900">{product.rating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500 text-sm font-medium">{product.reviews?.length || 128} avis vérifiés</span>
              </div>

              <div className="flex items-end gap-3 mb-8">
                <span className="text-5xl font-black text-gray-900">${product.price}</span>
                {product.discountPercentage > 0 && (
                    <div className="flex flex-col mb-1">
                        <span className="text-lg text-gray-400 line-through decoration-red-400 decoration-2 font-medium">
                            ${discountPrice}
                        </span>
                    </div>
                )}
              </div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 border-b border-gray-100 pb-8">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={() => addToCart(cartProduct)}
                className="flex-1 bg-gray-900 text-white py-4 px-8 rounded-xl font-bold text-lg hover:bg-green-600 transition-all duration-300 shadow-xl shadow-green-100 flex items-center justify-center gap-3 active:scale-95"
              >
                <ShoppingCart size={20} />
                Ajouter au panier
              </button>
              <button 
                onClick={() => toggleFavorite(cartProduct)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 flex items-center justify-center ${isFav ? 'border-red-100 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-gray-300'}`}
              >
                <Heart size={24} fill={isFav ? "currentColor" : "none"} strokeWidth={isFav ? 0 : 2} />
              </button>
            </div>

            {/* Features / Benefits */}
            <div className="grid grid-cols-2 gap-4 py-6">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mt-1">
                        <Truck size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">Livraison Gratuite</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Pour les commandes de plus de 50$</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-green-50 text-green-600 rounded-lg mt-1">
                        <ShieldCheck size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">Garantie 2 ans</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Certificat d'authenticité inclus</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-50 text-purple-600 rounded-lg mt-1">
                        <RefreshCw size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">Retours Faciles</h4>
                        <p className="text-xs text-gray-500 mt-0.5">30 jours pour changer d'avis</p>
                    </div>
                </div>
                 <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-50 text-orange-600 rounded-lg mt-1">
                        <Package size={20} />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">Expédition 24h</h4>
                        <p className="text-xs text-gray-500 mt-0.5">Commandez avant 14h</p>
                    </div>
                </div>
            </div>

            {/* Stock Status */}
             <div className="mt-6 flex items-center gap-2 text-sm font-medium">
                <span className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                {product.stock > 0 ? (
                    <span className="text-green-700">En stock ({product.stock} exemplaires)</span>
                ) : (
                    <span className="text-red-700">Rupture de stock</span>
                )}
            </div>
          </div>
        </div>

        {/* Technical Specs (Mock for professional look) */}
        <div className="mt-20 border-t border-gray-100 pt-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Caractéristiques Techniques</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                 {[
                    { label: "SKU", value: product.sku || "N/A" },
                    { label: "Marque", value: product.brand || "Générique" },
                    { label: "Poids", value: `${product.weight ? product.weight + 'g' : 'Non spécifié'}` },
                    { label: "Dimensions", value: product.dimensions ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth} cm` : "Standard" },
                    { label: "Garantie", value: product.warrantyInformation || "2 ans constructeur" },
                    { label: "Expédition", value: product.shippingInformation || "Standard" },
                 ].map((spec, idx) => (
                     <div key={idx} className="flex justify-between py-3 border-b border-gray-100">
                         <span className="text-gray-500 font-medium">{spec.label}</span>
                         <span className="text-gray-900 font-bold">{spec.value}</span>
                     </div>
                 ))}
            </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetailsPage;