import React from 'react';
import { Helmet } from 'react-helmet';
import ProductsList from '@/components/ProductsList';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const Store = () => {
  return (
    <>
      <Helmet>
        <title>Red Team Gear Store - Professional Equipment</title>
        <meta name="description" content="Official Red Team Arsenal store. Get the best hardware, merchandise, and digital tools for cybersecurity professionals." />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 text-center"
        >
            <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 mb-6">
                <ShoppingBag className="w-8 h-8 text-emerald-500" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
                Gear <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Store</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                Premium hardware, apparel, and digital assets for elite security professionals.
            </p>
        </motion.div>
        
        <ProductsList />
      </div>
    </>
  );
};

export default Store;