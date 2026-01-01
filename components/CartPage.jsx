import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowLeft, ShoppingBag, ShieldCheck, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, cartTotal } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
            <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6 transition-colors">
                <ArrowLeft size={16} className="mr-2" />
                Continuer mes achats
            </Link>
            <h1 className="text-3xl font-black text-gray-900">Mon Panier</h1>
            <p className="text-gray-500 mt-1">
                {cartItems.length} {cartItems.length > 1 ? 'articles' : 'article'}
            </p>
        </div>

        {cartItems.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items List */}
            <div className="flex-1 space-y-4">
              {cartItems.map((item, index) => (
                <div key={`${item.id}-${index}`} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 group hover:border-green-200 transition-colors">
                  <div className="w-24 h-24 bg-gray-50 rounded-xl flex-shrink-0 p-2 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                        <div>
                            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">{item.category}</span>
                            <h3 className="font-bold text-gray-900 text-lg truncate pr-4">{item.title}</h3>
                        </div>
                        <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors"
                            title="Retirer du panier"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>
                        {item.rating && (
                            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                                En stock
                            </span>
                        )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Résumé de la commande</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Sous-total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Livraison</span>
                    <span className="text-green-600 font-medium">Gratuite</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxes estimées</span>
                    <span>${(cartTotal * 0.05).toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-black text-gray-900">${(cartTotal * 1.05).toFixed(2)}</span>
                  </div>
                </div>

                <button className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-green-600 shadow-xl shadow-green-100 transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2">
                  <CreditCard size={20} />
                  Payer Maintenant
                </button>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
                    <ShieldCheck size={14} />
                    <span>Paiement 100% Sécurisé</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
            <div className="mx-auto w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag size={40} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Votre panier est vide</h2>
            <p className="text-gray-500 max-w-md mx-auto mb-8">
              Il semblerait que vous n'ayez pas encore craqué pour nos produits exceptionnels.
            </p>
            <Link 
                to="/" 
                className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-green-200"
            >
                <ArrowLeft size={18} />
                Retourner à la boutique
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
