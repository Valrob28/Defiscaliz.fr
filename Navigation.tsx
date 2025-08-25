import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, TrendingDown, TrendingUp } from 'lucide-react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Nos Offres', href: '/offres' },
    { name: 'Diagnostic Gratuit', href: '/diagnostic' },
    { name: 'Simulateur', href: '/simulateur' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="relative">
                <div className="w-10 h-10 bg-[#1E2A38] rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl font-poppins">D</span>
                </div>
                <TrendingDown className="absolute -top-1 -right-1 w-4 h-4 text-[#E67E22]" />
                <TrendingUp className="absolute -bottom-1 -right-1 w-4 h-4 text-[#E67E22]" />
              </div>
              <span className="text-[#1E2A38] font-bold text-xl font-poppins">Defiscaliz</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[#E67E22] bg-[#F5F6F7]'
                    : 'text-[#1E2A38] hover:text-[#E67E22] hover:bg-[#F5F6F7]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/diagnostic"
              className="bg-[#E67E22] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#D35400] transition-colors"
            >
              Diagnostic Gratuit
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#1E2A38] hover:text-[#E67E22] p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-[#E67E22] bg-[#F5F6F7]'
                      : 'text-[#1E2A38] hover:text-[#E67E22] hover:bg-[#F5F6F7]'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/diagnostic"
                className="block w-full text-center bg-[#E67E22] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#D35400] transition-colors mt-4"
                onClick={() => setIsMenuOpen(false)}
              >
                Diagnostic Gratuit
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;