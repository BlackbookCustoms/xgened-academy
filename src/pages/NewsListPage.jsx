import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useNews } from '@/contexts/NewsContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NewsCard from '@/components/NewsCard';
const NewsListPage = () => {
  const {
    news,
    loading
  } = useNews();
  const [searchTerm, setSearchTerm] = useState('');
  // Public list shows only published articles. Admin tab uses the same
  // useNews() data and renders both drafts + published.
  const filteredNews = news.filter(article =>
    article.published &&
    (article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description?.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  return <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>Latest News - XGEN Academy</title>
        <meta name="description" content="Stay updated with the latest news, announcements, and insights from XGEN Academy." />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-12">
          <motion.h1 initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest <span className="text-blue-600">News</span>
          </motion.h1>
          <motion.p initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.1
        }} className="text-xl text-gray-600 max-w-2xl mx-auto">XGEN Academy in the Community</motion.p>
        </div>

        <div className="mb-10 max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input type="text" placeholder="Search news..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white shadow-sm text-gray-900" />
        </div>

        {loading ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="bg-white rounded-2xl h-96 animate-pulse p-4 flex flex-col gap-4 border border-gray-100 shadow-sm">
                <div className="w-full h-48 bg-gray-200 rounded-xl"></div>
                <div className="h-4 bg-gray-200 w-1/3 rounded"></div>
                <div className="h-6 bg-gray-200 w-3/4 rounded"></div>
                <div className="h-4 bg-gray-200 w-full rounded mt-2"></div>
                <div className="h-4 bg-gray-200 w-5/6 rounded"></div>
              </div>)}
          </div> : filteredNews.length > 0 ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredNews.map((article, index) => <motion.div key={article.id} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.05
        }}>
                <NewsCard article={article} />
              </motion.div>)}
          </div> : <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-500">Check back later for updates or try a different search term.</p>
          </div>}
      </main>

      <Footer />
    </div>;
};
export default NewsListPage;