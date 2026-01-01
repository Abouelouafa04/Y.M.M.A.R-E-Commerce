import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import Logo from './Logo';

/**
 * AuthPage Component
 */
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (isLogin) {
      login(email, email.split('@')[0]);
    } else {
      register(email, name);
    }
    
    setLoading(false);
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
         <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-green-200/20 blur-3xl"></div>
         <div className="absolute top-[40%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-200/20 blur-3xl" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden relative z-10 border border-gray-100">
        
        {/* Header Section */}
        <div className="px-8 pt-8 pb-6 text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-gray-600 mb-6 text-xs font-bold uppercase tracking-wider transition-colors">
                <ArrowLeft size={14} />
                Retour boutique
            </Link>
            <div className="flex justify-center mb-6">
                <div style={{transition: 'transform 300ms cubic-bezier(0.4, 0, 0.2, 1)'}}>
                    <Logo size="lg" />
                </div>
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">
                {isLogin ? 'Bon retour !' : 'Rejoignez-nous'}
            </h2>
            <p className="text-gray-500 text-sm">
                {isLogin 
                    ? 'Entrez vos identifiants pour accéder à votre compte.' 
                    : 'Créez un compte pour profiter d\'offres exclusives.'}
            </p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
            <button 
                className={`flex-1 py-4 text-sm font-bold transition-colors relative ${isLogin ? 'text-green-600 bg-green-50/50' : 'text-gray-400 hover:text-gray-600'}`}
                onClick={() => setIsLogin(true)}
            >
                Connexion
                {isLogin && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500"></div>}
            </button>
            <button 
                className={`flex-1 py-4 text-sm font-bold transition-colors relative ${!isLogin ? 'text-green-600 bg-green-50/50' : 'text-gray-400 hover:text-gray-600'}`}
                onClick={() => setIsLogin(false)}
            >
                Inscription
                {!isLogin && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500"></div>}
            </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {!isLogin && (
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Nom complet</label>
                    <div className="relative">
                        <input
                            type="text"
                            required={!isLogin}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all bg-gray-50 focus:bg-white"
                            placeholder="John Doe"
                        />
                        <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
                    </div>
                </div>
            )}

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Adresse Email</label>
                <div className="relative">
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all bg-gray-50 focus:bg-white"
                        placeholder="vous@exemple.com"
                    />
                    <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Mot de passe</label>
                    {isLogin && (
                        <a href="#" className="text-xs font-semibold text-green-600 hover:text-green-700">Oublié ?</a>
                    )}
                </div>
                <div className="relative">
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all bg-gray-50 focus:bg-white"
                        placeholder="••••••••"
                    />
                    <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-gray-900 text-white font-bold py-4 rounded-xl hover:bg-green-600 transition-all duration-300 shadow-xl shadow-gray-200 hover:shadow-green-200 flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {loading ? (
                    <Loader2 size={20} className="animate-spin" />
                ) : (
                    <>
                        {isLogin ? 'Se connecter' : 'Créer mon compte'}
                        <ArrowRight size={20} />
                    </>
                )}
            </button>

            {/* Social Login */}
            <div className="relative mt-8">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500 font-medium">Ou continuez avec</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
                <button type="button" className="flex items-center justify-center py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                    <img src="https://cdn.simpleicons.org/google" alt="Google" className="w-5 h-5" />
                </button>
                <button type="button" className="flex items-center justify-center py-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                    <img src="https://cdn.simpleicons.org/apple" alt="Apple" className="w-5 h-5" />
                </button>
            </div>
        </form>

        {/* Footer */}
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-500">
                En continuant, vous acceptez nos <a href="#" className="underline hover:text-gray-900">Conditions d'utilisation</a> et notre <a href="#" className="underline hover:text-gray-900">Politique de confidentialité</a>.
            </p>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
