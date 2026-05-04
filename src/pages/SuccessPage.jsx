import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

const SuccessPage = () => {
  return (
    <>
      <Helmet>
        <title>Order Successful - Red Team Arsenal</title>
        <meta name="description" content="Your order has been successfully placed." />
      </Helmet>
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full glass-card-dark p-10 rounded-3xl border border-emerald-500/30 text-center shadow-2xl shadow-emerald-900/20"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-emerald-500/50"
          >
            <CheckCircle className="w-12 h-12 text-emerald-400" />
          </motion.div>
          
          <h1 className="text-3xl font-bold text-white mb-4">Payment Successful!</h1>
          <p className="text-slate-400 mb-8 text-lg leading-relaxed">
            Thank you for your purchase. Your gear is being prepared for deployment. A confirmation email has been sent to your inbox.
          </p>
          
          <div className="space-y-4">
            <Link to="/store" className="block w-full">
              <Button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6 rounded-xl text-lg">
                <ShoppingBag className="mr-2 w-5 h-5" /> Continue Shopping
              </Button>
            </Link>
            <Link to="/" className="block w-full">
              <Button variant="ghost" className="w-full text-slate-400 hover:text-white hover:bg-white/5 py-6 rounded-xl">
                Return to Arsenal <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SuccessPage;