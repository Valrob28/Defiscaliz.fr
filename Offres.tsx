import React from 'react';
import { Check, Star, ArrowRight } from 'lucide-react';

const Offres = () => {
  const offers = [
    {
      name: 'Audit Fiscal & Patrimonial',
      price: '149€',
      period: 'one shot',
      description: 'Analyse complète de votre situation fiscale et patrimoniale',
      features: [
        'Diagnostic fiscal personnalisé',
        'Stratégies d\'optimisation sur mesure',
        'Rapport détaillé (15-20 pages)',
        'Recommandations prioritaires',
        'Support email pendant 30 jours'
      ],
      popular: false,
      cta: 'Commander l\'audit'
    },
    {
      name: 'Suivi Patrimonial',
      price: '59€',
      period: '/mois',
      description: 'Accompagnement continu pour optimiser votre patrimoine',
      features: [
        'Suivi mensuel de votre situation',
        'Conseils personnalisés en continu',
        'Alerte sur les opportunités fiscales',
        'Mise à jour des stratégies',
        'Support prioritaire',
        'Webinaires exclusifs'
      ],
      popular: true,
      cta: 'Commencer l\'abonnement'
    },
    {
      name: 'Pack Premium Investisseur',
      price: 'Sur devis',
      period: '',
      description: 'Accompagnement complet pour les patrimoines > 500k€',
      features: [
        'Stratégie patrimoniale globale',
        'Optimisation fiscale avancée',
        'Conseil en investissement',
        'Support téléphonique illimité',
        'Rendez-vous mensuels',
        'Expertise transmission'
      ],
      popular: false,
      cta: 'Demander un devis'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <section className="bg-[#1E2A38] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">
              Nos Offres de Conseil
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choisissez la formule qui correspond le mieux à vos besoins et objectifs patrimoniaux
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offers.map((offer, index) => (
              <div
                key={index}
                className={`bg-white rounded-lg shadow-lg overflow-hidden relative ${
                  offer.popular ? 'ring-2 ring-[#E67E22] scale-105' : ''
                }`}
              >
                {offer.popular && (
                  <div className="absolute top-0 right-0 bg-[#E67E22] text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    <Star size={16} className="inline mr-1" />
                    Populaire
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2 font-poppins text-[#1E2A38]">
                    {offer.name}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {offer.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-[#1E2A38]">
                      {offer.price}
                    </span>
                    {offer.period && (
                      <span className="text-gray-500 ml-2">
                        {offer.period}
                      </span>
                    )}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {offer.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <Check size={20} className="text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center space-x-2 ${
                      offer.popular
                        ? 'bg-[#E67E22] text-white hover:bg-[#D35400]'
                        : 'bg-[#1E2A38] text-white hover:bg-[#2C3E50]'
                    }`}
                  >
                    <span>{offer.cta}</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12 font-poppins text-[#1E2A38]">
            Questions Fréquentes
          </h2>
          
          <div className="space-y-8">
            <div className="border-l-4 border-[#E67E22] pl-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1E2A38]">
                Combien puis-je économiser sur mes impôts ?
              </h3>
              <p className="text-gray-600">
                Nos clients économisent en moyenne 3 500€ par an. Le montant dépend de votre situation : 
                revenus, patrimoine, situation familiale. Notre diagnostic gratuit vous donnera une estimation personnalisée.
              </p>
            </div>

            <div className="border-l-4 border-[#E67E22] pl-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1E2A38]">
                Quelle est la différence avec un conseiller en banque ?
              </h3>
              <p className="text-gray-600">
                Nous avons un statut CIF (Conseil Indépendant Financier), ce qui garantit notre indépendance totale. 
                Contrairement aux conseillers bancaires, nous ne vendons aucun produit et ne touchons aucune commission.
              </p>
            </div>

            <div className="border-l-4 border-[#E67E22] pl-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1E2A38]">
                Comment fonctionne le suivi mensuel ?
              </h3>
              <p className="text-gray-600">
                Chaque mois, nous analysons l'évolution de votre situation et des opportunités fiscales. 
                Vous recevez des recommandations personnalisées et pouvez nous poser vos questions via notre plateforme.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offres;