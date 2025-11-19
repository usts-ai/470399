import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Recherche avancée',
      description: 'Explorez la base de données avec des filtres personnalisés et une recherche intelligente pour trouver rapidement les charmes qui vous intéressent.',
      color: 'from-[#8B0000] to-[#1C1C1C]',
    },
    {
      icon: '📚',
      title: 'Base de données enrichie',
      description: 'Accédez à une collection complète de charmes médiévaux avec des métadonnées détaillées, des images et des analyses approfondies.',
      color: 'from-[#1C1C1C] to-[#8B0000]',
    },
    {
      icon: '🖼️',
      title: 'Upload d\'images',
      description: 'Téléchargez et partagez des images de manuscrits, d\'artefacts et de documents historiques pour enrichir la base de données.',
      color: 'from-[#8B0000] to-[#D2B48C]',
    },
    {
      icon: '🔤',
      title: 'Caractères spéciaux',
      description: 'Utilisez des tables de caractères hébreux et grecs pour une transcription précise et fidèle des textes originaux.',
      color: 'from-[#1C1C1C] to-[#AEC6CF]',
    },
    {
      icon: '🎨',
      title: 'Interface moderne',
      description: 'Profitez d\'une expérience utilisateur optimisée avec un design responsive et des animations fluides pour une navigation agréable.',
      color: 'from-[#D2B48C] to-[#8B0000]',
    },
    {
      icon: '🔐',
      title: 'Gestion sécurisée',
      description: 'Bénéficiez d\'un système de gestion des droits utilisateurs pour garantir la sécurité et l\'intégrité des données.',
      color: 'from-[#AEC6CF] to-[#1C1C1C]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="base" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#1C1C1C] mb-4">
            Fonctionnalités principales
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez les outils et fonctionnalités qui font de CarminaBase une référence pour la recherche en Sciences Humaines et Sociales.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-[#FAF3E0] to-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center text-3xl mb-6 transform rotate-3 hover:rotate-6 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#1C1C1C] mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
