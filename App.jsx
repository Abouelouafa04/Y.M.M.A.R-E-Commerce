import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ExperienceSection from './components/ExperienceSection';
import BenefitsSection from './components/BenefitsSection';
import CategoryShowcase from './components/CategoryShowcase';
import CategorySection from './components/CategorySection';
import PromoBanner from './components/PromoBanner';
import Footer from './components/Footer';
import CategoryPage from './components/CategoryPage';
import FavoritesPage from './components/FavoritesPage';
import CartPage from './components/CartPage';
import AuthPage from './components/AuthPage';
import ProfilePage from './components/ProfilePage';
import ProductDetailsPage from './components/ProductDetailsPage';
import SearchResultsPage from './components/SearchResultsPage';
import BrandSection from './components/BrandSection';
import CategoryCollections from './components/CategoryCollections';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { AuthProvider } from './context/AuthContext';

/**
 * Component to handle scrolling to top on route change
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

/**
 * HomePage Component containing the original home layout
 */
const HomePage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from DummyJSON API for Home Page summary
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=194');
        const data = await response.json();
        
        const transformedProducts = data.products.map((p) => ({
          id: p.id,
          title: p.title,
          price: p.price,
          category: p.category,
          image: p.thumbnail,
          rating: p.rating,
          reviews: p.reviews?.length || 50,
          description: p.description
        }));
        
        setProducts(transformedProducts);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const getProductsByCategory = (categories) => {
    return products.filter(p => categories.includes(p.category));
  };

  const electronics = getProductsByCategory(['smartphones', 'laptops', 'tablets', 'mobile-accessories']);
  const fashion = getProductsByCategory(['mens-shirts', 'mens-shoes', 'womens-dresses', 'womens-shoes', 'womens-bags', 'tops']);
  const sports = getProductsByCategory(['sports-accessories', 'mens-shoes', 'sunglasses', 'mens-watches']);
  const home = getProductsByCategory(['furniture', 'home-decoration', 'kitchen-accessories']);
  const beauty = getProductsByCategory(['beauty', 'skin-care', 'fragrances']);

  return (
    <>
      <Hero />
      <BenefitsSection />
     <ExperienceSection /> 
      
      <CategoryShowcase />
      {loading ? (
        <div className="py-20 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      ) : (
        <main style={{ display: 'flex', flexDirection: 'column' }}>
          {/* Unified professional collections layout */}
          <CategoryCollections limit={4} />
        </main>
      )}
      <BrandSection />
    </>
  );
};

/**
 * Main App component
 */
const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <FavoritesProvider>
          <HashRouter>
            <ScrollToTop />
            <div className="min-h-screen bg-white font-sans flex flex-col">
              <Header />
              <div style={{ flex: 1 }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/category/:slug" element={<CategoryPage />} />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/search" element={<SearchResultsPage />} />
                  <Route path="/favorites" element={<FavoritesPage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/auth" element={<AuthPage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  {/* Catch-all route to ensure Homepage is the main interface */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
              <div className="border-t border-gray-100"></div>
              <Footer />
            </div>
          </HashRouter>
        </FavoritesProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
