import React, { useState, useEffect } from 'react';
import { Search, ArrowUpDown, AlertCircle, Eye, RefreshCw, MessageSquare, Download } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { exportContactsCSV } from '@/lib/applicationUtils';
import { relativeTime, fullTimestamp } from '@/lib/relativeTime';
import { Button } from '@/components/ui/button';
import ContactSubmissionDetailModal from './ContactSubmissionDetailModal';

const ContactSubmissionsTab = () => {
  const [submissions, setSubmissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  const fetchSubmissions = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: sortOrder === 'asc' });

      if (fetchError) throw fetchError;
      setSubmissions(data || []);
    } catch (err) {
      console.error('Error fetching contact submissions:', err);
      setError('Failed to load contact submissions. ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sortOrder]);

  const toggleSort = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const filteredSubmissions = submissions.filter(sub => {
    const searchString = `${sub.name} ${sub.email}`.toLowerCase();
    return searchString.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header & Toolbar */}
      <div className="p-6 border-b border-gray-200 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <MessageSquare className="text-blue-600" />
            Contact Form Submissions
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Total Submissions: <span className="font-bold text-gray-900">{filteredSubmissions.length}</span>
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
            />
          </div>
          <Button onClick={toggleSort} variant="outline" className="gap-2 shrink-0">
            <ArrowUpDown size={16} />
            {sortOrder === 'desc' ? 'Newest First' : 'Oldest First'}
          </Button>
          <Button
            onClick={() => exportContactsCSV(filteredSubmissions)}
            disabled={filteredSubmissions.length === 0}
            variant="outline"
            className="gap-2 shrink-0 disabled:opacity-50"
            title={filteredSubmissions.length === 0 ? 'Nothing to export' : `Export ${filteredSubmissions.length} contact(s) as CSV`}
          >
            <Download size={16} /> CSV
          </Button>
          <Button onClick={fetchSubmissions} variant="outline" size="icon" title="Refresh">
            <RefreshCw size={16} className={isLoading ? "animate-spin text-blue-600" : "text-gray-600"} />
          </Button>
        </div>
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto">
        {isLoading ? (
          <div className="p-12 text-center text-gray-500 space-y-4">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto" />
            <p className="animate-pulse">Loading contact submissions...</p>
          </div>
        ) : error ? (
          <div className="p-12 text-center text-red-500 flex flex-col items-center">
            <AlertCircle className="w-12 h-12 mb-4" />
            <p className="text-lg font-medium mb-4">{error}</p>
            <Button onClick={fetchSubmissions} variant="outline" className="gap-2">
              <RefreshCw size={16} /> Retry
            </Button>
          </div>
        ) : filteredSubmissions.length === 0 ? (
          <div className="p-12 text-center text-gray-500 flex flex-col items-center">
            <MessageSquare className="w-12 h-12 text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-1">No contact submissions found</p>
            <p>Wait for new inquiries or clear your search filters.</p>
          </div>
        ) : (
          <table className="w-full min-w-[800px] text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Name & Email</th>
                <th className="px-6 py-4 font-semibold">Phone</th>
                <th className="px-6 py-4 font-semibold max-w-xs">Message Preview</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredSubmissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-900">{sub.name}</p>
                    <p className="text-xs text-blue-600">{sub.email}</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-gray-900">{sub.phone}</p>
                  </td>
                  <td className="px-6 py-4 max-w-xs">
                    <p className="text-gray-600 truncate" title={sub.message}>
                      {sub.message}
                    </p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap" title={fullTimestamp(sub.created_at)}>
                    <div className="text-gray-900">{relativeTime(sub.created_at)}</div>
                    <div className="text-xs text-gray-400">{new Date(sub.created_at).toLocaleDateString()}</div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setSelectedSubmission(sub)} 
                      className="text-blue-600 hover:text-blue-800 hover:bg-blue-50"
                    >
                      <Eye className="h-4 w-4 mr-2" /> View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedSubmission && (
        <ContactSubmissionDetailModal 
          submission={selectedSubmission} 
          onClose={() => setSelectedSubmission(null)}
          onRefresh={fetchSubmissions}
        />
      )}
    </div>
  );
};

export default ContactSubmissionsTab;