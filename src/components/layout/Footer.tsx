import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <motion.footer 
      className="bg-gray-900 text-white py-12 mt-20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <motion.div 
              className="flex items-center mb-6" 
              whileHover={{ scale: 1.05 }}
            >
              <div className="mr-2 text-[#007BFF] font-bold text-2xl">D2C</div>
              <span className="font-semibold text-white">Automatisation</span>
            </motion.div>
            <p className="text-gray-300 mb-6">
              Une solution complète pour l'automatisation de vos procédés D2C, 
              incluant la gestion de la documentation, l'intégration Shopify et 
              la logistique.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'linkedin', 'instagram'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-[#007BFF]"
                  whileHover={{ scale: 1.2, backgroundColor: '#007BFF' }}
                  whileTap={{ scale: 0.9 }}
                >
                  <i className={`fab fa-${social}`}></i>
                  <span className="sr-only">{social}</span>
                </motion.a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Liens rapides</h3>
            <ul className="space-y-3">
              {['Dashboard', 'Produits', 'Boutiques', 'Documents', 'Logistique'].map((item, index) => (
                <motion.li key={index} whileHover={{ x: 5 }}>
                  <a href="#" className="text-gray-300 hover:text-[#007BFF]">{item}</a>
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contactez-nous</h3>
            <ul className="space-y-3">
              <motion.li className="flex items-center" whileHover={{ x: 5 }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-300">contact@d2c-auto.fr</span>
              </motion.li>
              <motion.li className="flex items-center" whileHover={{ x: 5 }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-300">01 23 45 67 89</span>
              </motion.li>
              <motion.li className="flex items-start" whileHover={{ x: 5 }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-[#007BFF] mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-300">123 Avenue de la Tech, 75001 Paris, France</span>
              </motion.li>
            </ul>
          </div>
        </div>
        
        <motion.div 
          className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p>&copy; {new Date().getFullYear()} D2C Automatisation. Tous droits réservés.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
