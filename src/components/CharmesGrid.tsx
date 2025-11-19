import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Charme {
  id: number;
  title: string;
  period: string;
  language: string;
  description: string;
  image: string;
  category: string;
}

const CharmesGrid: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const categories = ['Tous', 'Protection', 'Guérison', 'Amour', 'Magie', 'Religieux'];

  const charmes: Charme[] = [
    {
      id: 1,
      title: 'Charme de protection contre les maux',
      period: 'XIIe siècle',
      language: 'Latin',
      description: 'Un charme médiéval utilisé pour se protéger contre les maladies et les esprits malveillants.',
      image: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=600&q=80',
      category: 'Protection',
    },
    {
      id: 2,
      title: 'Incantation de guérison',
      period: 'XIIIe siècle',
      language: 'Anglais ancien',
      description: 'Formule magique destinée à accélérer la guérison des blessures et des maladies.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80',
      category: 'Guérison',
    },
    {
      id: 3,
      title: 'Charme d\'amour et de séduction',
      period: 'XIe siècle',
      language: 'Français ancien',
      description: 'Un texte magique utilisé pour attirer l\'amour et renforcer les liens affectifs.',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80',
      category: 'Amour',
    },
    {
      id: 4,
      title: 'Invocation spirituelle',
      period: 'XIVe siècle',
      language: 'Hébreu',
      description: 'Prière et invocation pour la protection divine et la guidance spirituelle.',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
      category: 'Religieux',
    },
    {
      id: 5,
      title: 'Sortilège de prospérité',
      period: 'XVe siècle',
      language: 'Latin',
      description: 'Charme destiné à attirer la richesse et la prospérité dans la vie quotidienne.',
      image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=600&q=80',
      category: 'Magie',
    },
    {
      id: 6,
      title: 'Bénédiction protectrice',
      period: 'XIIe siècle',
      language: 'Grec',
      description: 'Formule de bénédiction pour protéger les foyers et les familles des dangers.',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80',
      category: 'Protection',
    },
  ];

  const filteredCharmes = selectedCategory === 'Tous'
    ? charmes
    : charmes.filter(charme => charme.category === selectedCategory);

  return (
    <section id="recherche" className="py-20 bg-gradient-to-b from-white to-[#FAF3E0]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1C1C1C] mb-4">
            Explorez la collection
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez une sélection de charmes médiévaux de différentes époques et cultures.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-[#8B0000] to-[#1C1C1C] text-white shadow-lg'
                  : 'bg-white text-[#1C1C1C] border-2 border-gray-200 hover:border-[#8B0000]'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredCharmes.map((charme, index) => (
            <motion.div
              key={charme.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={charme.image}
                  alt={charme.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 bg-[#8B0000] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {charme.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">
                  {charme.title}
                </h3>
                <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <span>📅</span>
                    {charme.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <span>🌐</span>
                    {charme.language}
                  </span>
                </div>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {charme.description}
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-gradient-to-r from-[#8B0000] to-[#1C1C1C] text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Voir les détails
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CharmesGrid;
