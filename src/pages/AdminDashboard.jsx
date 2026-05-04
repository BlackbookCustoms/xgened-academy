import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Search, Filter, RefreshCw, Eye, AlertCircle, FileText, Calendar, Mail, UserCircle } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import AdminHeader from '@/components/AdminHeader';
import ApplicationDetailModal from '@/components/ApplicationDetailModal';
import { Button } from '@/components/ui/button';

const AdminDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApplications = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('applications')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;
      setApplications(data || []);
    } catch (err) {
      console.error('Error fetching applications:', err);
      setError('Failed to load application data. Please try refreshing.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusUpdate = (appId, newStatus) => {
    setApplications(prev => 
      prev.map(app => app.id === appId ? { ...app, status: newStatus } : app)
    );
  };

  const filteredApps = applications.filter(app => {
    const searchLower = searchTerm.toLowerCase();
    const fullName = `${app.first_name || ''} ${app.last_name || ''}`.toLowerCase();
    const email = (app.email || '').toLowerCase();
    
    const matchesSearch = fullName.includes(searchLower) || email.includes(searchLower);
    const matchesStatus = statusFilter === 'all' || (app.status || 'pending') === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    const s = (status || 'pending').toLowerCase();
    switch(s) {
      case 'accepted':
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 border border-green-200">Accepted</span>;
      case 'rejected':
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">Rejected</span>;
      case 'reviewing':
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">Reviewing</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 border border-yellow-200">Pending</span>;
    }
  };

  return (
    <div className="min-h-screen bg-admin-bg flex flex-col">
      <Helmet>
        <title>Dashboard - Admin Portal</title>
      </Helmet>
      
      <AdminHeader />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-admin-text-primary">Application Management</h2>
            <p className="text-admin-text-secondary mt-1">Review and process incoming submissions</p>
          </div>
          
          <Button 
            onClick={fetchApplications} 
            variant="outline" 
            className="w-full md:w-auto gap-2 bg-white text-admin-text-primary border-admin-border hover:bg-gray-50 shadow-sm"
          >
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Refresh Data
          </Button>
        </div>

        <div className="bg-admin-surface rounded-2xl shadow-sm border border-admin-border overflow-hidden flex flex-col">
          {/* Controls */}
          <div className="p-5 border-b border-admin-border bg-gray-50/50 flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search applicants by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="admin-input pl-10 w-full"
              />
            </div>
            <div className="relative min-w-[200px]">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="admin-input pl-9 w-full appearance-none bg-white"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="reviewing">Under Review</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Data Table Area */}
          <div className="flex-1 overflow-x-auto admin-scroll">
            {isLoading ? (
              <div className="p-16 flex flex-col items-center justify-center text-admin-text-secondary">
                <div className="w-10 h-10 border-4 border-admin-border border-t-admin-accent rounded-full animate-spin mb-4"></div>
                <p>Loading application data...</p>
              </div>
            ) : error ? (
              <div className="p-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-600">
                  <AlertCircle size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Data</h3>
                <p className="text-gray-500 mb-6 max-w-md">{error}</p>
                <Button onClick={fetchApplications} className="bg-admin-accent text-white">Try Again</Button>
              </div>
            ) : filteredApps.length === 0 ? (
              <div className="p-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <FileText size={32} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No Applications Found</h3>
                <p className="text-gray-500">
                  {searchTerm || statusFilter !== 'all' 
                    ? "Try adjusting your search or filters to see more results." 
                    : "There are currently no applications in the system."}
                </p>
              </div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Applicant Details</th>
                    <th>Contact Info</th>
                    <th>Type</th>
                    <th>Submission Date</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-border">
                  {filteredApps.map((app) => (
                    <tr key={app.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-admin-accent font-bold">
                            {(app.first_name?.[0] || '')}{(app.last_name?.[0] || '')}
                          </div>
                          <div>
                            <div className="font-semibold text-admin-text-primary">
                              {app.first_name} {app.last_name}
                            </div>
                            <div className="text-xs text-admin-text-secondary mt-0.5 truncate max-w-[200px]">
                              ID: {app.id.substring(0, 8)}...
                            </div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-sm text-admin-text-primary">
                            <Mail size={14} className="text-gray-400" />
                            {app.email}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="uppercase text-xs font-bold tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {app.application_type || 'Student'}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-1.5 text-sm text-admin-text-secondary">
                          <Calendar size={14} />
                          {new Date(app.created_at).toLocaleDateString(undefined, { 
                            year: 'numeric', month: 'short', day: 'numeric' 
                          })}
                        </div>
                      </td>
                      <td>
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="text-right">
                        <Button 
                          onClick={() => setSelectedApp(app)} 
                          variant="ghost" 
                          size="sm"
                          className="text-admin-accent hover:text-blue-800 hover:bg-blue-50 font-medium"
                        >
                          <Eye size={16} className="mr-2" />
                          View Details
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          {!isLoading && !error && filteredApps.length > 0 && (
            <div className="p-4 border-t border-admin-border bg-gray-50 text-xs text-admin-text-secondary font-medium">
              Showing {filteredApps.length} application(s)
            </div>
          )}
        </div>
      </main>

      {selectedApp && (
        <ApplicationDetailModal 
          application={selectedApp} 
          onClose={() => setSelectedApp(null)} 
          onUpdateStatus={handleStatusUpdate}
        />
      )}
    </div>
  );
};

export default AdminDashboard;