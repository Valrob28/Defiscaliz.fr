import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi
    setTimeout(() => {
      alert('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
      setFormData({ nom: '', email: '', telephone: '', sujet: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <section className="bg-[#1E2A38] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">
            Contactez-nous
          </h1>
          <p className="text-xl text-gray-300">
            Une question sur votre patrimoine ? Nous sommes là pour vous accompagner
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Informations de contact */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Nos coordonnées
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#E67E22] p-3 rounded-lg">
                      <Mail className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E2A38]">Email</h3>
                      <p className="text-gray-600">contact@defiscaliz.fr</p>
                      <p className="text-sm text-gray-500">Réponse sous 24h</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#E67E22] p-3 rounded-lg">
                      <Phone className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E2A38]">Téléphone</h3>
                      <p className="text-gray-600">01 23 45 67 89</p>
                      <p className="text-sm text-gray-500">Lun-Ven 9h-18h</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#E67E22] p-3 rounded-lg">
                      <MapPin className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E2A38]">Adresse</h3>
                      <p className="text-gray-600">Paris, France</p>
                      <p className="text-sm text-gray-500">Rendez-vous uniquement</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="bg-[#E67E22] p-3 rounded-lg">
                      <Clock className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#1E2A38]">Horaires</h3>
                      <p className="text-gray-600">Lundi - Vendredi</p>
                      <p className="text-sm text-gray-500">9h00 - 18h00</p>
                    </div>
                  </div>
                </div>

                {/* Calendly Integration Placeholder */}
                <div className="mt-8 p-6 bg-[#F5F6F7] rounded-lg">
                  <h3 className="font-semibold text-[#1E2A38] mb-3 flex items-center">
                    <MessageCircle size={20} className="mr-2" />
                    Prendre rendez-vous
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Réservez un créneau de 30 minutes pour un échange personnalisé sur votre situation patrimoniale.
                  </p>
                  <button className="w-full bg-[#E67E22] text-white py-3 rounded-lg font-semibold hover:bg-[#D35400] transition-colors">
                    Réserver un rendez-vous
                  </button>
                  <p className="text-xs text-gray-500 mt-2 text-center">
                    Première consultation gratuite
                  </p>
                </div>
              </div>
            </div>

            {/* Formulaire de contact */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Envoyez-nous un message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.nom}
                        onChange={(e) => handleInputChange('nom', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent"
                        placeholder="Votre nom et prénom"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent"
                        placeholder="votre.email@exemple.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        value={formData.telephone}
                        onChange={(e) => handleInputChange('telephone', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent"
                        placeholder="06 12 34 56 78"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sujet *
                      </label>
                      <select
                        required
                        value={formData.sujet}
                        onChange={(e) => handleInputChange('sujet', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent"
                      >
                        <option value="">Choisissez un sujet</option>
                        <option value="optimisation-fiscale">Optimisation fiscale</option>
                        <option value="placement-retraite">Placement retraite</option>
                        <option value="investissement-immobilier">Investissement immobilier</option>
                        <option value="transmission-patrimoine">Transmission patrimoine</option>
                        <option value="autre">Autre sujet</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent resize-none"
                      placeholder="Décrivez votre situation et vos objectifs patrimoniaux..."
                    ></textarea>
                  </div>

                  <div className="bg-[#F5F6F7] p-4 rounded-lg">
                    <p className="text-sm text-gray-600">
                      <strong>Confidentialité :</strong> Vos données personnelles sont traitées de manière confidentielle 
                      et ne seront jamais transmises à des tiers. Elles sont uniquement utilisées pour répondre à votre demande.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#E67E22] text-white py-4 rounded-lg font-semibold hover:bg-[#D35400] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <Send size={20} />
                        <span>Envoyer le message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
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
                Combien coûte un premier rendez-vous ?
              </h3>
              <p className="text-gray-600">
                La première consultation de 30 minutes est entièrement gratuite et sans engagement. 
                Elle nous permet de faire connaissance et d'analyser vos besoins.
              </p>
            </div>

            <div className="border-l-4 border-[#E67E22] pl-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1E2A38]">
                Êtes-vous vraiment indépendants ?
              </h3>
              <p className="text-gray-600">
                Oui, nous avons le statut CIF (Conseil Indépendant Financier) qui garantit notre totale indépendance. 
                Nous ne touchons aucune commission sur les produits que nous recommandons.
              </p>
            </div>

            <div className="border-l-4 border-[#E67E22] pl-6">
              <h3 className="text-xl font-semibold mb-2 text-[#1E2A38]">
                Dans quels délais puis-je avoir un rendez-vous ?
              </h3>
              <p className="text-gray-600">
                Nous proposons généralement des créneaux dans les 48 à 72 heures suivant votre demande. 
                Pour les situations urgentes, nous nous efforçons de trouver un créneau dans la journée.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;