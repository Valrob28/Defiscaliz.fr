import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

const Blog = () => {
  const articles = [
    {
      id: 1,
      title: "5 stratégies simples pour réduire vos impôts dès cette année",
      excerpt: "Découvrez les méthodes les plus efficaces pour optimiser votre fiscalité et économiser plusieurs milliers d'euros d'impôts.",
      image: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Optimisation fiscale",
      date: "15 janvier 2025",
      readTime: "5 min",
      author: "Sophie Martin"
    },
    {
      id: 2,
      title: "PER vs Assurance-vie : quel placement choisir pour votre retraite ?",
      excerpt: "Analyse comparative des deux placements préférés des Français pour préparer leur retraite et optimiser leur fiscalité.",
      image: "https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Retraite",
      date: "12 janvier 2025",
      readTime: "8 min",
      author: "Thomas Dubois"
    },
    {
      id: 3,
      title: "Investissement locatif : comment défiscaliser avec la loi Pinel",
      excerpt: "Guide complet pour profiter des avantages fiscaux de la loi Pinel et constituer un patrimoine immobilier rentable.",
      image: "https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Immobilier",
      date: "10 janvier 2025",
      readTime: "12 min",
      author: "Marie Lefevre"
    },
    {
      id: 4,
      title: "Transmission de patrimoine : anticiper pour optimiser",
      excerpt: "Les clés pour transmettre votre patrimoine à vos héritiers en minimisant les droits de succession.",
      image: "https://images.pexels.com/photos/8293641/pexels-photo-8293641.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Transmission",
      date: "8 janvier 2025",
      readTime: "10 min",
      author: "Philippe Rousseau"
    },
    {
      id: 5,
      title: "SCPI : diversifier son patrimoine avec l'immobilier papier",
      excerpt: "Tout comprendre sur les SCPI pour investir dans l'immobilier professionnel sans les contraintes de gestion.",
      image: "https://images.pexels.com/photos/6892620/pexels-photo-6892620.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Investissement",
      date: "5 janvier 2025",
      readTime: "7 min",
      author: "Julien Moreau"
    },
    {
      id: 6,
      title: "Crédit d'impôt et rénovation énergétique : maximisez vos économies",
      excerpt: "Comment bénéficier des aides fiscales pour vos travaux de rénovation énergétique et réduire vos impôts.",
      image: "https://images.pexels.com/photos/8961251/pexels-photo-8961251.jpeg?auto=compress&cs=tinysrgb&w=600",
      category: "Défiscalisation",
      date: "3 janvier 2025",
      readTime: "6 min",
      author: "Camille Bernard"
    }
  ];

  const categories = ["Tous", "Optimisation fiscale", "Retraite", "Immobilier", "Transmission", "Investissement", "Défiscalisation"];
  const [selectedCategory, setSelectedCategory] = React.useState("Tous");

  const filteredArticles = selectedCategory === "Tous" 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F5F6F7]">
      {/* Header */}
      <section className="bg-[#1E2A38] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 font-poppins">
              Blog Patrimonial
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Conseils, stratégies et actualités pour optimiser votre patrimoine et votre fiscalité
            </p>
          </div>
        </div>
      </section>

      {/* Filtres de catégories */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category
                    ? 'bg-[#E67E22] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#E67E22] text-white px-3 py-1 rounded-full text-sm font-medium">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-3 font-poppins text-[#1E2A38] line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <User size={14} />
                        <span>{article.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock size={14} />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-sm text-gray-500">
                      <Calendar size={14} />
                      <span>{article.date}</span>
                    </div>
                    
                    <button className="text-[#E67E22] hover:text-[#D35400] font-medium flex items-center space-x-1 transition-colors">
                      <span>Lire la suite</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#1E2A38] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4 font-poppins">
            Restez informé de nos derniers conseils
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Recevez chaque semaine nos meilleures stratégies patrimoniales directement dans votre boîte mail
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
              required
            />
            <button
              type="submit"
              className="bg-[#E67E22] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#D35400] transition-colors whitespace-nowrap"
            >
              S'abonner
            </button>
          </form>
          
          <p className="text-sm text-gray-400 mt-4">
            Aucun spam. Désabonnement en un clic.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Blog;