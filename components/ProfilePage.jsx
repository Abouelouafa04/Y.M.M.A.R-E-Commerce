import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LogOut, Package, User, CreditCard, Bell, Settings, ArrowLeft } from 'lucide-react';

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/auth');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
           <div>
             <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Retour boutique
            </Link>
            <h1 className="text-3xl font-black text-gray-900">Mon Compte</h1>
           </div>
           <button 
             onClick={handleLogout}
             className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 bg-red-50 hover:bg-red-100 transition-colors font-semibold text-sm"
           >
             <LogOut size={16} />
             Déconnexion
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* User Card */}
            <div className="col-span-1">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
                    <div className="w-24 h-24 mx-auto bg-green-100 rounded-full p-1 mb-4">
                        <img 
                            src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}`} 
                            alt={user.name} 
                            className="w-full h-full rounded-full object-cover border-2 border-white shadow-sm"
                        />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                    <p className="text-gray-500 text-sm mb-6">{user.email}</p>
                    
                    <div className="flex justify-center gap-2">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wide">
                            Membre Premium
                        </span>
                    </div>
                </div>

                <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-50 font-bold text-gray-900">Menu</div>
                    <nav className="flex flex-col">
                        <button className="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left text-sm font-medium text-gray-700">
                            <Package size={18} className="text-gray-400" />
                            Mes Commandes
                        </button>
                        <button className="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left text-sm font-medium text-gray-700">
                            <CreditCard size={18} className="text-gray-400" />
                            Moyens de paiement
                        </button>
                        <button className="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left text-sm font-medium text-gray-700">
                            <Bell size={18} className="text-gray-400" />
                            Notifications
                        </button>
                        <button className="flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-left text-sm font-medium text-gray-700">
                            <Settings size={18} className="text-gray-400" />
                            Paramètres
                        </button>
                    </nav>
                </div>
            </div>

            {/* Content Area */}
            <div className="col-span-1 md:col-span-2 space-y-8">
                {/* Recent Orders Placeholder */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Package size={20} className="text-green-600" />
                        Commandes Récentes
                    </h3>
                    <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        <Package size={40} className="mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500 font-medium">Aucune commande récente</p>
                        <Link to="/" className="text-green-600 font-bold text-sm hover:underline mt-2 inline-block">
                            Commencer le shopping
                        </Link>
                    </div>
                </div>

                {/* Personal Info Placeholder */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <User size={20} className="text-blue-600" />
                        Informations Personnelles
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Nom Complet</label>
                            <input type="text" value={user.name} readOnly className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-700" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">Email</label>
                            <input type="text" value={user.email} readOnly className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-700" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
