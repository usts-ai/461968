import React from 'react';
import { motion } from 'framer-motion';

const DashboardHero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#007BFF] to-[#40E0D0] text-white rounded-xl shadow-xl mb-10">
      <motion.div 
        className="absolute inset-0 z-0 opacity-30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1.5 }}
      >
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="Gradient1" cx="50%" cy="50%" fx="0.441602%" fy="50%" r=".5">
              <animate attributeName="fx" dur="34s" values="0%;3%;0%" repeatCount="indefinite"></animate>
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.5)"></stop>
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)"></stop>
            </radialGradient>
            <radialGradient id="Gradient2" cx="50%" cy="50%" fx="2.68147%" fy="50%" r=".5">
              <animate attributeName="fx" dur="23.5s" values="0%;3%;0%" repeatCount="indefinite"></animate>
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.5)"></stop>
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)"></stop>
            </radialGradient>
            <radialGradient id="Gradient3" cx="50%" cy="50%" fx="0.836536%" fy="50%" r=".5">
              <animate attributeName="fx" dur="21.5s" values="0%;3%;0%" repeatCount="indefinite"></animate>
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.5)"></stop>
              <stop offset="100%" stopColor="rgba(255, 255, 255, 0)"></stop>
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#Gradient1)">
            <animate attributeName="x" dur="20s" values="25%;0%;25%" repeatCount="indefinite" />
            <animate attributeName="y" dur="21s" values="0%;25%;0%" repeatCount="indefinite" />
          </rect>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#Gradient2)">
            <animate attributeName="x" dur="22s" values="25%;0%;25%" repeatCount="indefinite" />
            <animate attributeName="y" dur="24s" values="0%;25%;0%" repeatCount="indefinite" />
          </rect>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#Gradient3)">
            <animate attributeName="x" dur="23s" values="25%;0%;25%" repeatCount="indefinite" />
            <animate attributeName="y" dur="24s" values="0%;25%;0%" repeatCount="indefinite" />
          </rect>
        </svg>
      </motion.div>

      <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center">
        <motion.div
          className="md:w-3/5 mb-8 md:mb-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1 
            className="text-2xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Bienvenue sur votre portail d'automatisation D2C
          </motion.h1>
          <motion.p 
            className="text-white/80 mb-6 max-w-xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Gérez facilement vos produits, boutiques et intégrations Shopify. Automatisez la création de documents et l'intégration avec votre système logistique.
          </motion.p>
          <motion.div 
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <motion.button 
              className="bg-white text-[#007BFF] px-6 py-2 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              Ajouter un produit
            </motion.button>
            <motion.button 
              className="bg-transparent border-2 border-white text-white px-6 py-2 rounded-full font-medium hover:bg-white hover:bg-opacity-10 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir les statistiques
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="md:w-2/5 flex justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img 
            src="https://images.pexels.com/photos/7688460/pexels-photo-7688460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
            alt="Dashboard visualization" 
            className="w-full max-w-sm rounded-lg shadow-2xl transform -rotate-6 hover:rotate-0 transition-all duration-300"
            whileHover={{ scale: 1.05, rotate: 0 }}
          />
        </motion.div>
      </div>

      <div className="bg-blue-900/20 backdrop-blur-sm p-4 md:p-6 relative z-10">
        <div className="flex flex-wrap justify-around gap-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-3xl font-bold">127</p>
            <p className="text-white/70 text-sm">Produits</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-3xl font-bold">94</p>
            <p className="text-white/70 text-sm">Validations</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <p className="text-3xl font-bold">15</p>
            <p className="text-white/70 text-sm">Boutiques</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            <p className="text-3xl font-bold">33</p>
            <p className="text-white/70 text-sm">En attente</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHero;
