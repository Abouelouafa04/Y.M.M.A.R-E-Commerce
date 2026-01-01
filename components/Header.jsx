import React, { useState, useEffect } from 'react';
import { Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { CATEGORIES } from '../types';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { suggestGiftIdea } from '../services/geminiService';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';

const Header = () => {
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const { isAuthenticated, user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = async (e) => {
      e.preventDefault();
      if (!searchQuery.trim()) return;
      // navigate to search results page with query
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  const isActive = (path) => {
      if (path === '/') return location.pathname === '/';
      return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <div className="flex-shrink-0 flex items-center gap-4">
            <button 
                className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="flex items-center">
              <Logo size="md" />
            </Link>
          </div>

          <div className="hidden md:flex flex-1 max-w-2xl mx-auto relative group">
            <form onSubmit={handleSearch} className="w-full relative">
                <input
                type="text"
                placeholder="Search products, brands, categories..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all text-sm text-gray-700 placeholder-gray-400 bg-gray-50/50 hover:bg-white"
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if(e.target.value === '') setAiSuggestion(null);
                }}
                />
                <div className="absolute left-3 top-2.5 text-gray-400 group-focus-within:text-green-500 transition-colors">
                <Search size={20} strokeWidth={2} />
                </div>
            </form>
            
            {aiSuggestion && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-100 p-4 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 text-green-600 font-medium mb-2">
                        <span className="text-xs uppercase tracking-wider bg-green-100 px-2 py-0.5 rounded-full">Gemini AI Assistant</span>
                    </div>
                    <div className="prose prose-sm max-w-none text-gray-600">
                        {aiSuggestion.split('\n').map((line, i) => <p key={i} className="my-1">{line}</p>)}
                    </div>
                </div>
            )}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <Link 
              to={isAuthenticated ? "/profile" : "/auth"} 
              className="text-gray-600 hover:text-gray-900 transition-colors relative group"
            >
              <User size={24} strokeWidth={1.5} className={isAuthenticated ? "text-green-600 fill-green-50" : ""} />
              {isAuthenticated && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
              )}
            </Link>
            
            <Link to="/favorites" className="text-gray-600 hover:text-red-500 transition-colors hidden sm:block relative group">
              <Heart size={24} strokeWidth={1.5} />
              {favoritesCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white group-hover:scale-110 transition-transform">
                  {favoritesCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="text-gray-600 hover:text-gray-900 transition-colors relative group">
              <ShoppingCart size={24} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#f97316] text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white group-hover:scale-110 transition-transform">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      <div className={`border-t border-gray-100 bg-white ${isMenuOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav>
                <ul className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-3 lg:py-0 gap-2 lg:gap-8 overflow-x-auto no-scrollbar">
                    {CATEGORIES.map((cat, index) => {
                        const active = isActive(cat.href);
                        return (
                            <li key={index} className="flex-shrink-0">
                                <Link 
                                to={cat.href}
                                className={`block px-3 py-2 lg:py-4 text-sm font-medium transition-colors relative group whitespace-nowrap ${
                                    active ? 'text-[#22c55e]' : 'text-gray-700 hover:text-[#22c55e] hover:bg-gray-50 lg:hover:bg-transparent'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                                >
                                {cat.label}
                                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#22c55e] transition-transform duration-200 origin-left hidden lg:block ${
                                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                                }`}></span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </div>
      </div>

        <div className="md:hidden px-4 pb-4 bg-white border-b border-gray-100">
         <form onSubmit={(e) => handleSearch(e)} className="relative">
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-gray-50 focus:outline-none focus:border-green-500 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute left-3 top-2 text-gray-400">
            <Search size={18} />
          </div>
         </form>
        </div>
    </header>
  );
};

export default Header;
