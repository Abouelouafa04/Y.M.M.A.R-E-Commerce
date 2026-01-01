import React from 'react';
import { Truck, RotateCcw, Wallet, Gift, Headset } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: "Livraison Offerte",
    description: "Dès 150€ d'achat"
  },
  {
    icon: RotateCcw,
    title: "Retour sous 30j",
    description: "Satisfait ou remboursé"
  },
  {
    icon: Wallet,
    title: "Paiement Sécurisé",
    description: "100% crypté & sûr"
  },
  {
    icon: Gift,
    title: "Cadeaux Spéciaux",
    description: "Pour nos membres"
  },
  {
    icon: Headset,
    title: "Support 24/7",
    description: "À votre écoute"
  }
];

const BenefitsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-nowrap justify-center items-stretch gap-8 lg:gap-12">
          {BENEFITS.map((benefit, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center text-center flex-1 min-w-0"
            >
              {/* Icon */}
              <div className="mb-6">
                <benefit.icon size={40} strokeWidth={1.2} className="text-gray-300" />
              </div>
              
              {/* Title */}
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-widest mb-2 whitespace-nowrap">
                {benefit.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-gray-500 font-normal">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
