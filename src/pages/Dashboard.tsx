import React from 'react';
import { motion } from 'framer-motion';
import DashboardHero from '../components/dashboard/DashboardHero';
import FeatureCards from '../components/dashboard/FeatureCards';
import StatCard from '../components/dashboard/StatCard';
import StatChart from '../components/dashboard/StatChart';
import ProductTable from '../components/dashboard/ProductTable';
import ActivityList from '../components/dashboard/ActivityList';
import { statsData } from '../data/mockData';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-24 pb-10">
        <div className="container mx-auto px-4">
          <DashboardHero />
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Nos fonctionnalités</h2>
            <FeatureCards />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Tableau de bord</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {statsData.map((stat, index) => (
                <StatCard 
                  key={stat.id}
                  id={stat.id}
                  label={stat.label}
                  value={stat.value}
                  change={stat.change}
                  changeType={stat.changeType as 'increase' | 'decrease'}
                  icon={stat.icon}
                  delay={index}
                />
              ))}
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            <div className="lg:col-span-2">
              <StatChart type="area" title="Évolution des produits et validations" />
            </div>
            <div>
              <ActivityList />
            </div>
          </div>
          
          <div className="mb-10">
            <ProductTable />
          </div>
          
          <motion.div
            className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-xl p-8 text-white text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Prêt à automatiser votre processus D2C?</h3>
            <p className="mb-6 max-w-2xl mx-auto">Optimisez votre workflow, générez automatiquement vos documents et intégrez facilement vos produits dans votre système logistique.</p>
            <motion.button
              className="bg-white text-[#007BFF] px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all shadow-lg"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.95 }}
            >
              Commencer maintenant
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
