import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, TrendingDown, TrendingUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1E2A38] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo et description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-[#1E2A38] font-bold text-xl font-poppins">D</span>
                </div>
                <TrendingDown className="absolute -top-1 -right-1 w-4 h-4 text-[#E67E22]" />
                <TrendingUp className="absolute -bottom-1 -right-1 w-4 h-4 text-[#E67E22]" />
              </div>
              <span className="text-white font-bold text-xl font-poppins">Defiscaliz</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Cabinet digital de conseil patrimonial et fiscal indépendant. 
              Nous vous aidons à réduire vos impôts et optimiser votre patrimoine.
            </p>
            <p className="text-sm text-gray-400">
              Statut CIF - Conseil Indépendant Financier
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-poppins">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-[#E67E22] transition-colors">Accueil</Link></li>
              <li><Link to="/offres" className="text-gray-300 hover:text-[#E67E22] transition-colors">Nos Offres</Link></li>
              <li><Link to="/diagnostic" className="text-gray-300 hover:text-[#E67E22] transition-colors">Diagnostic Gratuit</Link></li>
              <li><Link to="/simulateur" className="text-gray-300 hover:text-[#E67E22] transition-colors">Simulateur</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-[#E67E22] transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-[#E67E22] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 font-poppins">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-[#E67E22]" />
                <span className="text-gray-300">contact@defiscaliz.fr</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-[#E67E22]" />
                <span className="text-gray-300">01 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-[#E67E22]" />
                <span className="text-gray-300">Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Defiscaliz. Tous droits réservés. | Mentions légales | Politique de confidentialité
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;