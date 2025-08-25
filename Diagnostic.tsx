import React, { useState } from 'react';
import { ArrowRight, FileText, Shield, TrendingUp } from 'lucide-react';

const Diagnostic = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    revenus: '',
    situationFamiliale: '',
    patrimoine: '',
    objectifs: [],
    email: '',
    prenom: '',
    nom: ''
  });

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleObjectiveToggle = (objective: string) => {
    const currentObjectives = formData.objectifs;
    if (currentObjectives.includes(objective)) {
      handleInputChange('objectifs', currentObjectives.filter(o => o !== objective));
    } else {
      handleInputChange('objectifs', [...currentObjectives, objective]);
    }
  };

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const submitDiagnostic = () => {
    // Ici, intégration avec votre service d'emailing (Mailerlite, Brevo, etc.)
    alert('Diagnostic envoyé ! Vous recevrez votre rapport personnalisé par email dans les prochaines minutes.');
  };

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <section className="bg-[#1E2A38] text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">
            Diagnostic Fiscal Gratuit
          </h1>
          <p className="text-xl text-gray-300">
            Découvrez en 5 minutes combien vous pourriez économiser en 2025
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Étape {step} sur 4
            </div>
            <div className="flex-1 mx-8">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-[#E67E22] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              {Math.round((step / 4) * 100)}%
            </div>
          </div>
        </div>
      </div>

      {/* Form Steps */}
      <section className="py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            
            {/* Step 1: Revenus */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Quels sont vos revenus annuels ?
                </h2>
                <div className="space-y-3">
                  {[
                    'Moins de 30 000€',
                    '30 000€ - 50 000€',
                    '50 000€ - 80 000€',
                    '80 000€ - 120 000€',
                    '120 000€ - 200 000€',
                    'Plus de 200 000€'
                  ].map((range) => (
                    <label key={range} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-[#F5F6F7]">
                      <input
                        type="radio"
                        name="revenus"
                        value={range}
                        checked={formData.revenus === range}
                        onChange={(e) => handleInputChange('revenus', e.target.value)}
                        className="w-4 h-4 text-[#E67E22]"
                      />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Situation Familiale */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Quelle est votre situation familiale ?
                </h2>
                <div className="space-y-3">
                  {[
                    'Célibataire sans enfant',
                    'Célibataire avec enfants',
                    'Marié(e) / Pacsé(e) sans enfant',
                    'Marié(e) / Pacsé(e) avec enfants',
                    'Divorcé(e) avec enfants'
                  ].map((situation) => (
                    <label key={situation} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-[#F5F6F7]">
                      <input
                        type="radio"
                        name="situationFamiliale"
                        value={situation}
                        checked={formData.situationFamiliale === situation}
                        onChange={(e) => handleInputChange('situationFamiliale', e.target.value)}
                        className="w-4 h-4 text-[#E67E22]"
                      />
                      <span>{situation}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Patrimoine */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-bold mb-6 font-poppins text-[#1E2A38]">
                  Quel est votre patrimoine approximatif ?
                </h2>
                <div className="space-y-3">
                  {[
                    'Moins de 50 000€',
                    '50 000€ - 100 000€',
                    '100 000€ - 300 000€',
                    '300 000€ - 500 000€',
                    '500 000€ - 1 000 000€',
                    'Plus de 1 000 000€'
                  ].map((range) => (
                    <label key={range} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-[#F5F6F7]">
                      <input
                        type="radio"
                        name="patrimoine"
                        value={range}
                        checked={formData.patrimoine === range}
                        onChange={(e) => handleInputChange('patrimoine', e.target.value)}
                        className="w-4 h-4 text-[#E67E22]"
                      />
                      <span>{range}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Objectifs et Contact */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-4 font-poppins text-[#1E2A38]">
                    Quels sont vos objectifs prioritaires ?
                  </h2>
                  <p className="text-gray-600 mb-6">Sélectionnez tous ceux qui vous intéressent</p>
                  <div className="space-y-3">
                    {[
                      'Réduire mes impôts',
                      'Optimiser ma retraite',
                      'Investir dans l\'immobilier',
                      'Développer mon épargne',
                      'Préparer ma transmission',
                      'Créer de la défiscalisation'
                    ].map((objectif) => (
                      <label key={objectif} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer hover:bg-[#F5F6F7]">
                        <input
                          type="checkbox"
                          checked={formData.objectifs.includes(objectif)}
                          onChange={() => handleObjectiveToggle(objectif)}
                          className="w-4 h-4 text-[#E67E22]"
                        />
                        <span>{objectif}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.prenom}
                      onChange={(e) => handleInputChange('prenom', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.nom}
                      onChange={(e) => handleInputChange('nom', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    />
                  </div>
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
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                    placeholder="votre.email@exemple.com"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Précédent
                </button>
              )}
              
              <div className="ml-auto">
                {step < 4 ? (
                  <button
                    onClick={nextStep}
                    disabled={
                      (step === 1 && !formData.revenus) ||
                      (step === 2 && !formData.situationFamiliale) ||
                      (step === 3 && !formData.patrimoine)
                    }
                    className="bg-[#E67E22] text-white px-6 py-2 rounded-lg hover:bg-[#D35400] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Suivant</span>
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    onClick={submitDiagnostic}
                    disabled={!formData.email || !formData.prenom || !formData.nom}
                    className="bg-[#E67E22] text-white px-6 py-2 rounded-lg hover:bg-[#D35400] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    <span>Recevoir mon diagnostic</span>
                    <FileText size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Garanties */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <Shield className="mx-auto text-[#1E2A38] mb-2" size={24} />
              <p className="text-sm text-gray-600">100% gratuit et sans engagement</p>
            </div>
            <div className="text-center">
              <FileText className="mx-auto text-[#1E2A38] mb-2" size={24} />
              <p className="text-sm text-gray-600">Rapport personnalisé détaillé</p>
            </div>
            <div className="text-center">
              <TrendingUp className="mx-auto text-[#1E2A38] mb-2" size={24} />
              <p className="text-sm text-gray-600">Estimation de vos économies</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Diagnostic;