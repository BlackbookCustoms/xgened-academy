import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Eye, AlertCircle, FileText, Calendar, Mail, Download, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { exportToCSV } from '@/lib/applicationUtils';
import { relativeTime, fullTimestamp } from '@/lib/relativeTime';
import ApplicationDetailModal from '@/components/ApplicationDetailModal';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ApplicationsTab = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [pendingId, setPendingId] = useState(null);     // row currently mid-transition
  const { toast } = useToast();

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
      setError('Failed to load application data. Please try refreshing.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  const handleStatusUpdate = (appId, newStatus) =>
    setApplications(prev => prev.map(app => app.id === appId ? { ...app, status: newStatus } : app));

  const quickStatus = async (app, newStatus, label) => {
    if (!window.confirm(
      `Mark ${app.first_name || ''} ${app.last_name || ''}'s application as ${label}? ` +
      (newStatus === 'accepted' || newStatus === 'rejected'
        ? 'They will be emailed automatically.' : '')
    )) return;
    setPendingId(app.id);
    try {
      const { error } = await supabase
        .from('applications')
        .update({ status: newStatus })
        .eq('id', app.id)
        .select()
        .single();
      if (error) throw error;
      handleStatusUpdate(app.id, newStatus);
      toast({ title: 'Status updated', description: `${app.first_name || 'Applicant'} → ${label}.` });
    } catch (err) {
      toast({ title: 'Update failed', description: err?.message || 'Please try again.', variant: 'destructive' });
    } finally {
      setPendingId(null);
    }
  };

  const filteredApps = applications.filter(app => {
    const searchLower = searchTerm.toLowerCase();
    const fullName = `${app.first_name || ''} ${app.last_name || ''}`.toLowerCase();
    const email = (app.email || '').toLowerCase();
    const matchesSearch = fullName.includes(searchLower) || email.includes(searchLower);
    const matchesStatus = statusFilter === 'all' || (app.status || 'pending') === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusBadge = (status) => {
    const s = (status || 'pending').toLowerCase();
    const map = {
      accepted:  'bg-green-100 text-green-800 border-green-200',
      rejected:  'bg-red-100 text-red-800 border-red-200',
      reviewing: 'bg-blue-100 text-blue-800 border-blue-200',
      pending:   'bg-yellow-100 text-yellow-800 border-yellow-200',
    };
    const label = { accepted: 'Accepted', rejected: 'Rejected', reviewing: 'Reviewing', pending: 'Pending' }[s] || 'Pending';
    return <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${map[s] || map.pending}`}>{label}</span>;
  };

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Applications</h2>
          <p className="text-gray-500 mt-1">Review and process incoming submissions</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => exportToCSV(filteredApps)}
            disabled={filteredApps.length === 0}
            variant="outline"
            className="gap-2 disabled:opacity-50"
            title={filteredApps.length === 0 ? 'No applications to export' : `Export ${filteredApps.length} application(s) as CSV`}
          >
            <Download size={16} /> Export CSV
          </Button>
          <Button onClick={fetchApplications} variant="outline" className="gap-2">
            <RefreshCw size={16} className={isLoading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-200 bg-gray-50/50 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search applicants by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
            />
          </div>
          <div className="relative min-w-[200px]">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white text-gray-900"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="reviewing">Under Review</option>
              <option value="accepted">Accepted</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-16 flex flex-col items-center text-gray-500">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mb-4" />
              <p>Loading...</p>
            </div>
          ) : error ? (
            <div className="p-12 text-center text-red-600">
              <AlertCircle className="w-12 h-12 mx-auto mb-4" />
              <p className="font-semibold mb-4">{error}</p>
              <Button onClick={fetchApplications}>Try Again</Button>
            </div>
          ) : filteredApps.length === 0 ? (
            <div className="p-16 text-center text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="font-semibold text-gray-900 mb-1">No applications found</p>
              <p>{searchTerm || statusFilter !== 'all' ? 'Try adjusting your filters.' : 'Submissions will appear here.'}</p>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-700 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold">Applicant</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Type</th>
                  <th className="px-6 py-4 font-semibold">Submitted</th>
                  <th className="px-6 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 font-bold">
                          {(app.first_name?.[0] || '')}{(app.last_name?.[0] || '')}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{app.first_name} {app.last_name}</div>
                          <div className="text-xs text-gray-500 mt-0.5 truncate max-w-[200px]">ID: {String(app.id || '').substring(0, 8)}…</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-900"><Mail size={14} className="text-gray-400" />{app.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="uppercase text-xs font-bold tracking-wider text-gray-500 bg-gray-100 px-2 py-1 rounded">{app.application_type || 'Student'}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-gray-600" title={fullTimestamp(app.created_at || app.created)}>
                        <Calendar size={14} />{relativeTime(app.created_at || app.created)}
                      </div>
                    </td>
                    <td className="px-6 py-4">{statusBadge(app.status)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end items-center gap-1">
                        {app.status !== 'reviewing' && (
                          <Button
                            onClick={() => quickStatus(app, 'reviewing', 'Reviewing')}
                            disabled={pendingId === app.id}
                            variant="ghost" size="sm"
                            className="text-blue-600 hover:bg-blue-50 px-2"
                            title="Mark as Reviewing"
                          >
                            <Clock size={16} />
                          </Button>
                        )}
                        {app.status !== 'accepted' && (
                          <Button
                            onClick={() => quickStatus(app, 'accepted', 'Accepted')}
                            disabled={pendingId === app.id}
                            variant="ghost" size="sm"
                            className="text-green-600 hover:bg-green-50 px-2"
                            title="Accept (will email applicant)"
                          >
                            <CheckCircle2 size={16} />
                          </Button>
                        )}
                        {app.status !== 'rejected' && (
                          <Button
                            onClick={() => quickStatus(app, 'rejected', 'Rejected')}
                            disabled={pendingId === app.id}
                            variant="ghost" size="sm"
                            className="text-red-600 hover:bg-red-50 px-2"
                            title="Reject (will email applicant)"
                          >
                            <XCircle size={16} />
                          </Button>
                        )}
                        <Button onClick={() => setSelectedApp(app)} variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-50 ml-1">
                          <Eye size={16} className="mr-2" /> View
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

export default ApplicationsTab;
