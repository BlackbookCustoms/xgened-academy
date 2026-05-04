import React, { useEffect, useState } from 'react';
import { Eye, Users, TrendingUp, Globe } from 'lucide-react';
import { pb } from '@/lib/customSupabaseClient';

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().replace('T', ' ');
};

const startOfWeekAgo = () => {
  const d = new Date();
  d.setDate(d.getDate() - 7);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().replace('T', ' ');
};

const Card = ({ icon: Icon, label, value, sub, color }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
      <Icon className="w-6 h-6" />
    </div>
    <div className="min-w-0">
      <div className="text-2xl font-bold text-gray-900 leading-tight">{value}</div>
      <div className="text-sm text-gray-500 mt-0.5">{label}</div>
      {sub && <div className="text-xs text-gray-400 mt-0.5 truncate">{sub}</div>}
    </div>
  </div>
);

const AdminTraffic = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    let cancelled = false;
    let unsub;

    const refresh = async () => {
      try {
        const today = startOfToday();
        const weekAgo = startOfWeekAgo();
        const [todayList, weekList, allTime] = await Promise.all([
          pb.collection('page_views').getList(1, 500, {
            filter: `created >= "${today}"`,
            sort: '-created',
          }),
          pb.collection('page_views').getList(1, 1, { filter: `created >= "${weekAgo}"` }),
          pb.collection('page_views').getList(1, 1),
        ]);
        if (cancelled) return;

        // Compute unique sessions and top path from today's view list (already fetched)
        const sessions = new Set();
        const pathCount = {};
        for (const r of todayList.items) {
          if (r.session_id) sessions.add(r.session_id);
          pathCount[r.path] = (pathCount[r.path] || 0) + 1;
        }
        const topPath = Object.entries(pathCount).sort((a, b) => b[1] - a[1])[0];

        setData({
          today:        todayList.totalItems,
          uniqueToday:  sessions.size,
          week:         weekList.totalItems,
          allTime:      allTime.totalItems,
          topPath:      topPath ? `${topPath[0]} (${topPath[1]})` : '—',
        });
      } catch (_) {
        if (!cancelled) setData({ today: 0, uniqueToday: 0, week: 0, allTime: 0, topPath: '—' });
      }
    };

    refresh();
    pb.collection('page_views').subscribe('*', refresh).then((u) => { unsub = u; }).catch(() => {});

    return () => { cancelled = true; try { unsub?.(); } catch (_) {} };
  }, []);

  if (!data) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-gray-200 p-5 h-[88px] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Site traffic</h3>
        <span className="text-xs text-gray-400">live</span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card icon={Eye}        label="Visits today"     value={data.today}       color="bg-blue-100 text-blue-700" />
        <Card icon={Users}      label="Unique today"     value={data.uniqueToday} color="bg-purple-100 text-purple-700" />
        <Card icon={TrendingUp} label="Visits last 7 days" value={data.week}      color="bg-emerald-100 text-emerald-700" />
        <Card icon={Globe}      label="All-time visits"  value={data.allTime}     sub={data.topPath !== '—' ? `Top page today: ${data.topPath}` : undefined} color="bg-orange-100 text-orange-700" />
      </div>
    </section>
  );
};

export default AdminTraffic;
