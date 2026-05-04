import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, RefreshCw, Newspaper, Eye, EyeOff } from 'lucide-react';
import { useNews } from '@/contexts/NewsContext';
import NewsForm from '@/components/NewsForm';
import { Button } from '@/components/ui/button';
import { relativeTime, fullTimestamp } from '@/lib/relativeTime';

const NewsTab = () => {
  const { news, loading, fetchNews, deleteNews, updateNews } = useNews();
  const [editing, setEditing] = useState(null);   // article being edited, or 'new'

  useEffect(() => { fetchNews(); }, [fetchNews]);

  const togglePublished = async (article) => {
    await updateNews(article.id, { ...article, published: !article.published });
  };

  if (editing) {
    return (
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{editing === 'new' ? 'New article' : 'Edit article'}</h2>
          <Button variant="outline" onClick={() => setEditing(null)}>Back to list</Button>
        </div>
        <NewsForm
          initialData={editing === 'new' ? null : editing}
          onSuccess={() => { setEditing(null); fetchNews(); }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">News</h2>
          <p className="text-gray-500 mt-1">Post updates that show on the public News page</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={fetchNews} variant="outline" className="gap-2">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Refresh
          </Button>
          <Button onClick={() => setEditing('new')} className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus size={16} /> New article
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-gray-500">
            <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
            Loading…
          </div>
        ) : news.length === 0 ? (
          <div className="p-16 text-center text-gray-500">
            <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="font-semibold text-gray-900 mb-1">No articles yet</p>
            <p>Click "New article" to publish your first update.</p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Title</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Updated</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {news.map(a => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900">{a.title}</div>
                    {a.description && <div className="text-xs text-gray-500 mt-1 truncate max-w-md">{a.description}</div>}
                  </td>
                  <td className="px-6 py-4">
                    {a.published
                      ? <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200"><Eye size={12} /> Published</span>
                      : <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-200"><EyeOff size={12} /> Draft</span>}
                  </td>
                  <td className="px-6 py-4 text-gray-600" title={fullTimestamp(a.updated || a.updated_at || a.created)}>{relativeTime(a.updated || a.updated_at || a.created)}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => togglePublished(a)} title={a.published ? 'Unpublish' : 'Publish'}>
                        {a.published ? <EyeOff size={16} /> : <Eye size={16} />}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => setEditing(a)}><Edit size={16} /></Button>
                      <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-800 hover:bg-red-50"
                        onClick={() => { if (confirm(`Delete "${a.title}"?`)) deleteNews(a.id); }}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default NewsTab;
