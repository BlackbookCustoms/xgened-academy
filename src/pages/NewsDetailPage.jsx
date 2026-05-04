import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { newsImageUrl } from '@/lib/files';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

const NewsDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [navArticles, setNavArticles] = useState({ prev: null, next: null });

  useEffect(() => {
    const fetchArticleDetails = async () => {
      setLoading(true);
      try {
        const { data: currentArticle, error: fetchError } = await supabase
          .from('news')
          .select('*')
          .eq('id', id)
          .single();

        if (fetchError) throw fetchError;
        setArticle(currentArticle);

        // Fetch all to find prev/next
        const { data: allNews } = await supabase
          .from('news')
          .select('id, title')
          .order('created_at', { ascending: false });
          
        if (allNews) {
          const currentIndex = allNews.findIndex(a => a.id === id);
          setNavArticles({
            prev: currentIndex < allNews.length - 1 ? allNews[currentIndex + 1] : null,
            next: currentIndex > 0 ? allNews[currentIndex - 1] : null
          });
        }

      } catch (err) {
        console.error("Error fetching article:", err);
        setError("Article not found or error loading content.");
      } finally {
        setLoading(false);
      }
    };

    fetchArticleDetails();
    window.scrollTo(0, 0);
  }, [id]);

  // Parse Facebook embeds after content is loaded and rendered
  useEffect(() => {
    if (article && window.FB) {
      setTimeout(() => {
        window.FB.XFBML.parse();
      }, 100);
    }
  }, [article]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow pt-32 pb-20 px-4 max-w-4xl mx-auto w-full animate-pulse">
          <div className="h-8 bg-gray-200 w-24 rounded mb-8"></div>
          <div className="h-12 bg-gray-200 w-3/4 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 w-1/4 rounded mb-8"></div>
          <div className="w-full h-96 bg-gray-200 rounded-2xl mb-8"></div>
          <div className="space-y-4">
            <div className="h-4 bg-gray-200 w-full rounded"></div>
            <div className="h-4 bg-gray-200 w-full rounded"></div>
            <div className="h-4 bg-gray-200 w-5/6 rounded"></div>
          </div>
        </main>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-grow pt-32 pb-20 px-4 text-center flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">{error || "Article not found"}</h2>
          <Button onClick={() => navigate('/news')}>Back to News</Button>
        </main>
      </div>
    );
  }

  // Process content for specific article overrides
  let processedContent = article.content || '';
  if (article.title === "XGEN Academy visits KCSOS") {
    // Remove old plain text links or blockquotes to avoid duplicates
    processedContent = processedContent.replace(/<div class="fb-video".*?<\/div>/gs, '');
    processedContent = processedContent.replace(/https:\/\/(?:www\.)?(?:fb\.watch|facebook\.com)\/[^\s<]+/g, '');
    
    const iframeEmbed = `
      <div class="w-full max-w-2xl mx-auto my-10 flex justify-center overflow-hidden rounded-xl shadow-xl bg-black">
        <iframe 
          src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1983077905577562%2F&show_text=false&width=560&t=0" 
          width="560" 
          height="314" 
          style="border:none;overflow:hidden;max-width:100%;" 
          scrolling="no" 
          frameborder="0" 
          allowfullscreen="true" 
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share">
        </iframe>
      </div>
    `;

    // Append the iframe if it's not already in the content
    if (!processedContent.includes('facebook.com/plugins/video.php')) {
      processedContent += iframeEmbed;
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Helmet>
        <title>{article.title} - XGEN Academy News</title>
        <meta name="description" content={article.description || `Read about ${article.title} on XGEN Academy.`} />
      </Helmet>
      
      <Header />
      
      <main className="flex-grow pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <button 
          onClick={() => navigate('/news')}
          className="flex items-center text-gray-500 hover:text-blue-600 transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to News
        </button>

        <article className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          {newsImageUrl(article, { thumb: '1200x900' }) && (
            <div className="w-full h-64 md:h-[400px] overflow-hidden">
              <img
                src={newsImageUrl(article, { thumb: '1200x900' })}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div className="p-8 md:p-12">
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="flex items-center">
                <Calendar size={16} className="mr-2" />
                {new Date(article.created_at).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="flex items-center">
                <Clock size={16} className="mr-2" />
                {Math.max(1, Math.ceil((article.content?.length || 0) / 1000))} min read
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {article.title}
            </h1>

            {article.description && (
              <p className="text-xl text-gray-600 mb-8 font-medium leading-relaxed border-l-4 border-blue-500 pl-4">
                {article.description}
              </p>
            )}

            <div 
              className="prose prose-lg prose-blue max-w-none text-gray-700 whitespace-pre-wrap flex flex-col"
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          </div>
        </article>

        {/* Navigation */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-200 pt-8">
          {navArticles.prev ? (
            <Link 
              to={`/news/${navArticles.prev.id}`}
              className="flex items-center group text-left w-full sm:w-1/2 p-4 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-100"
            >
              <ChevronLeft className="text-gray-400 group-hover:text-blue-600 mr-3 shrink-0 transition-colors" />
              <div>
                <p className="text-sm text-gray-500 mb-1">Previous Article</p>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-1">{navArticles.prev.title}</p>
              </div>
            </Link>
          ) : <div className="w-full sm:w-1/2"></div>}

          {navArticles.next ? (
            <Link 
              to={`/news/${navArticles.next.id}`}
              className="flex items-center justify-end group text-right w-full sm:w-1/2 p-4 rounded-xl hover:bg-white hover:shadow-sm transition-all border border-transparent hover:border-gray-100"
            >
              <div>
                <p className="text-sm text-gray-500 mb-1">Next Article</p>
                <p className="font-semibold text-gray-900 group-hover:text-blue-600 line-clamp-1">{navArticles.next.title}</p>
              </div>
              <ChevronRight className="text-gray-400 group-hover:text-blue-600 ml-3 shrink-0 transition-colors" />
            </Link>
          ) : <div className="w-full sm:w-1/2"></div>}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NewsDetailPage;