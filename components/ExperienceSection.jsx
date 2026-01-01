import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import '../styles/ExperienceSection.css';

const ExperienceSection = () => {
  return (
    <section className="experience-section">
      {/*/} SUPPRIMER cette div en trop - elle est dupliquée */}
      <div className="experience-container">
        {/*/} Colonne gauche - Contenu */}
        <div className="experience-content">
          {/*/} Heading */}
          <h2>
            Plus qu'une boutique,
            <span className="highlight">une expérience de vie.</span>
          </h2>

          {/*/} Description */}
          <p>
            Nous croyons que le shopping en ligne ne devrait pas être une simple transaction, mais une découverte. Chaque produit de notre catalogue est sélectionné avec une rigueur absolue pour garantir style, innovation et durabilité.
          </p>

          {/*/} Features */}
          <div className="experience-features">
            {[
              { title: "Sélection Premium", desc: "Des produits triés sur le volet parmi les meilleures marques mondiales pour assurer une qualité irréprochable." },
              { title: "Authenticité Certifiée", desc: "Chaque article est rigoureusement inspecté et certifié original avant d'arriver entre vos mains." },
              { title: "Service Conciergerie", desc: "Une équipe dédiée disponible 24/7 pour répondre à vos moindres désirs et personnaliser votre expérience." }
            ].map((item, idx) => (
              <div key={idx} className="feature-item">
                <CheckCircle2 className="feature-icon" size={22} strokeWidth={2} />
                <div className="feature-content">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/*/} Colonne droite - Images */}
        <div className="experience-images">
          {/*/} Image principale - Grande */}
          <div className="image-main">
            <img 
              src="https://images.unsplash.com/photo-1595777707802-78ab81ef1722?auto=format&fit=crop&q=80&w=600&h=800" 
              alt="Femme fashion" 
            />
            {/*/} Badge White */}
            <div className="image-badge">
              <p className="badge-label">Clients</p>
              <p className="badge-desc">font confiance</p>
            </div>
          </div>

         
        </div>
      </div> 
    </section>
  );
};

export default ExperienceSection;