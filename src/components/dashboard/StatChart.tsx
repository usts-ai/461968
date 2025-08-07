import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { chartData } from '../../data/mockData';

interface StatChartProps {
  type: 'area' | 'bar';
  title: string;
}

const StatChart: React.FC<StatChartProps> = ({ type, title }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
      }
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <h3 className="text-xl font-bold text-gray-800 mb-6">{title}</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'area' ? (
            <AreaChart
              data={chartData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorProduits" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#007BFF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorValidations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00C07F" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00C07F" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="mois" />
              <YAxis />
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="produits" 
                stroke="#007BFF" 
                fillOpacity={1} 
                fill="url(#colorProduits)" 
              />
              <Area 
                type="monotone" 
                dataKey="validations" 
                stroke="#00C07F" 
                fillOpacity={1} 
                fill="url(#colorValidations)" 
              />
            </AreaChart>
          ) : (
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="mois" />
              <YAxis />
              <Tooltip contentStyle={{ borderRadius: '8px' }} />
              <Legend />
              <Bar dataKey="produits" fill="#007BFF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="validations" fill="#00C07F" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default StatChart;
