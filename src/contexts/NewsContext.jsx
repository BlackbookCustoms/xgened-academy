import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

const NewsContext = createContext();

export const useNews = () => useContext(NewsContext);

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  const fetchNews = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNews(data || []);
      setError(null);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError(err.message);
      toast({
        title: "Error fetching news",
        description: err.message,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createNews = async (newsData) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('news')
        .insert([newsData])
        .select()
        .single();

      if (error) throw error;
      setNews(prev => [data, ...prev]);
      toast({ title: "Success", description: "News article created successfully." });
      return data;
    } catch (err) {
      console.error("Error creating news:", err);
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateNews = async (id, newsData) => {
    setLoading(true);
    try {
      // PocketBase auto-stamps the system `updated` field; pass the payload
      // through as-is so FormData uploads work for file fields.
      const { data, error } = await supabase
        .from('news')
        .update(newsData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setNews(prev => prev.map(n => n.id === id ? data : n));
      toast({ title: "Success", description: "News article updated successfully." });
      return data;
    } catch (err) {
      console.error("Error updating news:", err);
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteNews = async (id) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('news')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setNews(prev => prev.filter(n => n.id !== id));
      toast({ title: "Success", description: "News article deleted." });
    } catch (err) {
      console.error("Error deleting news:", err);
      toast({ title: "Error", description: err.message, variant: "destructive" });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  return (
    <NewsContext.Provider value={{ news, loading, error, fetchNews, createNews, updateNews, deleteNews }}>
      {children}
    </NewsContext.Provider>
  );
};