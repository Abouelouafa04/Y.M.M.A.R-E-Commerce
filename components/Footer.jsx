import React from 'react';
import Logo from './Logo';
import '../styles/Footer.css';

/**
 * Footer Component
 */
const Footer = () => {
  return (
    <footer className="site-footer bg-white text-gray-600 relative border-t border-gray-200">
      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 py-16">
        <div className="col-span-1 md:col-span-2">
          <div className="mb-6">
            <Logo size="md" />
          </div>
          <p className="max-w-md text-gray-500">
            Votre destination privilégiée pour le shopping en ligne. Nous allions technologie et style pour une expérience unique.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Navigation</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-green-600 transition-colors">Nouveautés</a></li>
            <li><a href="#" className="hover:text-green-600 transition-colors">Meilleures Ventes</a></li>
            <li><a href="#" className="hover:text-green-600 transition-colors">Catégories</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 mb-6">Légal</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-green-600 transition-colors">Conditions Générales</a></li>
            <li><a href="#" className="hover:text-green-600 transition-colors">Confidentialité</a></li>
            <li><a href="#" className="hover:text-green-600 transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

{/* Copyright */}
{/* Copyright */}
<div className="bg-gray-50 border-t border-gray-100 
                flex items-center justify-center min-h-[100px]">
  <div className="w-full px-4 py-8">
    <div className="max-w-md mx-auto text-center text-sm text-gray-500"> {/* Conteneur plus étroit */}
      <p>&copy; {new Date().getFullYear()} M.M.Y.A.R ONLINE STORE. Tous droits réservés.</p>
    </div>
  </div>
</div>
    </footer>
  );
};

export default Footer;
