import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Smartphone, TrendingUp, CheckCircle, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#1E2A38] to-[#2C3E50] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins">
              Payez moins d'impôts et développez votre patrimoine
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Avec un conseil digital indépendant
            </p>
            <p className="text-lg mb-8 text-gray-400 max-w-2xl mx-auto">
              Un diagnostic personnalisé en moins de 5 minutes pour savoir combien vous pouvez économiser en 2025.
            </p>
            <Link
              to="/diagnostic"
              className="bg-[#E67E22] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#D35400] transition-all transform hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Faire mon diagnostic gratuit</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Arguments principaux */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-[#F5F6F7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-[#1E2A38]" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-poppins text-[#1E2A38]">Indépendance CIF</h3>
              <p className="text-gray-600">
                Conseil totalement indépendant sans commission. Nous ne vendons aucun produit, 
                nous vous orientons vers les meilleures solutions.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-[#F5F6F7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="text-[#1E2A38]" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-poppins text-[#1E2A38]">100% Digital</h3>
              <p className="text-gray-600">
                Plateforme moderne et intuitive. Accédez à vos conseils personnalisés 
                où vous voulez, quand vous voulez.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-[#F5F6F7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-[#1E2A38]" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 font-poppins text-[#1E2A38]">Suivi Annuel</h3>
              <p className="text-gray-600">
                Accompagnement personnalisé tout au long de l'année avec mise à jour 
                de votre stratégie selon l'évolution de votre situation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Pourquoi nous choisir */}
      <section className="py-16 bg-[#F5F6F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins text-[#1E2A38]">
              Pourquoi 2000+ clients nous font confiance ?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Une approche sur-mesure pour optimiser votre fiscalité et développer votre patrimoine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4 font-poppins text-[#1E2A38]">
                Économies réalisées par nos clients
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>Économie moyenne de 3 500€ d'impôts par an</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>Optimisation patrimoniale sur mesure</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span>Strategies de transmission optimisées</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h3 className="text-xl font-bold mb-4 font-poppins text-[#1E2A38]">
                Témoignage client
              </h3>
              <div className="flex items-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-600 italic mb-4">
                "Grâce à Defiscaliz, j'ai économisé 4 200€ d'impôts cette année. 
                Leur approche digitale est très pratique et leurs conseils sont précis."
              </p>
              <p className="font-semibold text-[#1E2A38]">
                - Marie L., Cadre dirigeante
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#E67E22]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 font-poppins text-white">
            Prêt à optimiser votre fiscalité ?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Commencez par notre diagnostic gratuit et découvrez votre potentiel d'économies
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/diagnostic"
              className="bg-white text-[#E67E22] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center space-x-2"
            >
              <span>Diagnostic gratuit</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/simulateur"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#E67E22] transition-colors"
            >
              Simulateur d'investissement
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;