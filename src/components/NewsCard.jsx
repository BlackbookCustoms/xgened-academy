import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { newsImageUrl } from '@/lib/files';

const NewsCard = ({ article }) => {
  const navigate = useNavigate();
  const cover = newsImageUrl(article, { thumb: '400x300' });

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="news-card bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 flex flex-col h-full"
      onClick={() => navigate(`/news/${article.id}`)}
    >
      <div className="relative h-48 overflow-hidden bg-gray-100">
        {cover ? (
          <img
            src={cover}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-50 text-blue-200">
            <span className="text-4xl font-bold opacity-50">XGEN</span>
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <Calendar size={14} className="mr-2" />
          {new Date(article.created_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{article.title}</h3>
        <p className="text-gray-600 line-clamp-3 mb-4 flex-grow">{article.description}</p>
        <span className="text-blue-600 font-semibold text-sm hover:text-blue-800 transition-colors mt-auto inline-block">
          Read more →
        </span>
      </div>
    </motion.div>
  );
};

export default NewsCard;