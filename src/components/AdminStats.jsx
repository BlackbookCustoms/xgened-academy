import React, { useEffect, useState } from 'react';
import { FileText, Clock, CheckCircle2, XCircle, MessageSquare, Newspaper } from 'lucide-react';
import { pb } from '@/lib/customSupabaseClient';

const Card = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <div className="text-2xl font-bold text-gray-900 leading-tight">{value}</div>
      <div className="text-sm text-gray-500 mt-0.5">{label}</div>
    </div>
  </div>
);

const fetchStats = async () => {
  const [pending, reviewing, accepted, rejected, contacts, publishedNews] = await Promise.all([
    pb.collection('applications').getList(1, 1, { filter: "status = 'pending'" }),
    pb.collection('applications').getList(1, 1, { filter: "status = 'reviewing'" }),
    pb.collection('applications').getList(1, 1, { filter: "status = 'accepted'" }),
    pb.collection('applications').getList(1, 1, { filter: "status = 'rejected'" }),
    pb.collection('contact_submissions').getList(1, 1),
    pb.collection('news').getList(1, 1, { filter: 'published = true' }),
  ]);
  return {
    pending:       pending.totalItems,
    reviewing:     reviewing.totalItems,
    accepted:      accepted.totalItems,
    rejected:      rejected.totalItems,
    contacts:      contacts.totalItems,
    publishedNews: publishedNews.totalItems,
  };
};

const AdminStats = () => {
  const [stats, setStats] = useState(null);
  const [pulse, setPulse] = useState(0); // increments on realtime event for visual ping

  useEffect(() => {
    let cancelled = false;
    let unsubApps, unsubContacts, unsubNews;

    const refresh = async () => {
      try {
        const next = await fetchStats();
        if (!cancelled) setStats(next);
      } catch (_) {
        if (!cancelled) setStats({ pending: 0, reviewing: 0, accepted: 0, rejected: 0, contacts: 0, publishedNews: 0 });
      }
    };

    const onChange = () => {
      setPulse((p) => p + 1);
      refresh();
    };

    refresh();

    // Best-effort realtime subscriptions; subscribe() can fail in production
    // builds with stricter rules — guarded so failure doesn't break the page.
    pb.collection('applications').subscribe('*', onChange).then((u) => { unsubApps = u; }).catch(() => {});
    pb.collection('contact_submissions').subscribe('*', onChange).then((u) => { unsubContacts = u; }).catch(() => {});
    pb.collection('news').subscribe('*', onChange).then((u) => { unsubNews = u; }).catch(() => {});

    return () => {
      cancelled = true;
      try { unsubApps?.(); } catch (_) {}
      try { unsubContacts?.(); } catch (_) {}
      try { unsubNews?.(); } catch (_) {}
    };
  }, []);

  if (!stats) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 h-[88px] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8 transition-shadow ${pulse ? 'animate-pulse-once' : ''}`}>
      <Card icon={Clock}        label="Pending"   value={stats.pending}    color="bg-yellow-100 text-yellow-700" />
      <Card icon={FileText}     label="Reviewing" value={stats.reviewing}  color="bg-blue-100 text-blue-700" />
      <Card icon={CheckCircle2} label="Accepted"  value={stats.accepted}   color="bg-green-100 text-green-700" />
      <Card icon={XCircle}      label="Rejected"  value={stats.rejected}   color="bg-red-100 text-red-700" />
      <Card icon={MessageSquare} label="Contacts" value={stats.contacts}   color="bg-purple-100 text-purple-700" />
      <Card icon={Newspaper}    label="Published" value={stats.publishedNews} color="bg-gray-100 text-gray-700" />
    </div>
  );
};

export default AdminStats;
