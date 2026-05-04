import React, { useEffect, useState } from 'react';
import { Save, RefreshCw, Settings, MapPin, Home, QrCode, Mail, DollarSign, Cog } from 'lucide-react';
import { pb } from '@/lib/customSupabaseClient';
import { invalidateSiteContent } from '@/hooks/useSiteContent';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

// Map key prefixes to section metadata for grouping in the UI.
const SECTIONS = [
  { id: 'contact',  label: 'Contact info',     icon: MapPin,     match: (k) => k.startsWith('contact_') },
  { id: 'homepage', label: 'Homepage',         icon: Home,       match: (k) => k.startsWith('homepage_') },
  { id: 'qr',       label: 'QR landing page',  icon: QrCode,     match: (k) => k.startsWith('qr_') },
  { id: 'email',    label: 'Email templates',  icon: Mail,       match: (k) => k.startsWith('email_') },
  { id: 'plan',     label: 'Hub plan prices',  icon: DollarSign, match: (k) => k.startsWith('plan_') },
  { id: 'system',   label: 'System',           icon: Cog,        match: () => true }, // catch-all
];

const groupRows = (rows) => {
  const groups = SECTIONS.map((s) => ({ ...s, rows: [] }));
  for (const row of rows) {
    const target = groups.find((g) => g.match(row.key));
    if (target) target.rows.push(row);
  }
  return groups.filter((g) => g.rows.length > 0);
};

const SiteContentTab = () => {
  const [rows, setRows] = useState([]);
  const [draft, setDraft] = useState({});      // key -> in-flight value
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const load = async () => {
    setLoading(true);
    try {
      const data = await pb.collection('site_content').getFullList({ sort: '+key' });
      setRows(data);
      setDraft(Object.fromEntries(data.map(r => [r.key, r.value || ''])));
    } catch (err) {
      toast({ title: 'Failed to load content', description: err?.message, variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const dirty = rows.some(r => (draft[r.key] ?? '') !== (r.value ?? ''));

  const saveAll = async () => {
    setSaving(true);
    try {
      const changed = rows.filter(r => (draft[r.key] ?? '') !== (r.value ?? ''));
      for (const r of changed) {
        await pb.collection('site_content').update(r.id, { value: draft[r.key] });
      }
      invalidateSiteContent();
      toast({ title: 'Saved', description: `${changed.length} change${changed.length === 1 ? '' : 's'} written. Refresh the public page to see updates.` });
      await load();
    } catch (err) {
      toast({ title: 'Save failed', description: err?.message, variant: 'destructive' });
    } finally {
      setSaving(false);
    }
  };

  const inputFor = (row) => {
    const value = draft[row.key] ?? '';
    const onChange = (e) => setDraft(d => ({ ...d, [row.key]: e.target.value }));
    const baseClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900";
    if (row.kind === 'multiline') {
      return <textarea rows={4} value={value} onChange={onChange} className={baseClass} />;
    }
    if (row.kind === 'url') {
      return <input type="url" value={value} onChange={onChange} placeholder="https://…" className={baseClass} />;
    }
    return <input type="text" value={value} onChange={onChange} className={baseClass} />;
  };

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Site content</h2>
          <p className="text-gray-500 mt-1">Edit text and URLs that show on the public site. Saves go live immediately.</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={load} variant="outline" className="gap-2">
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} /> Reload
          </Button>
          <Button onClick={saveAll} disabled={!dirty || saving} className="gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300">
            {saving ? <><RefreshCw size={16} className="animate-spin" /> Saving</> : <><Save size={16} /> Save changes</>}
          </Button>
        </div>
      </div>

      {loading ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4" />
          Loading…
        </div>
      ) : rows.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center text-gray-500">
          <Settings className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p>No content keys yet. Add rows in the PocketBase admin (collection: site_content).</p>
        </div>
      ) : (
        <div className="space-y-6">
          {groupRows(rows).map((group) => {
            const dirtyCount = group.rows.filter(r => (draft[r.key] ?? '') !== (r.value ?? '')).length;
            const SectionIcon = group.icon;
            return (
              <section key={group.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <header className="px-6 py-4 border-b border-gray-100 bg-gray-50/50 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    <SectionIcon size={16} />
                  </div>
                  <h3 className="font-bold text-gray-900">{group.label}</h3>
                  {dirtyCount > 0 && (
                    <span className="ml-auto text-xs px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full font-semibold">
                      {dirtyCount} unsaved
                    </span>
                  )}
                </header>
                <div className="p-6 space-y-6">
                  {group.rows.map((row) => {
                    const isDirty = (draft[row.key] ?? '') !== (row.value ?? '');
                    return (
                      <div key={row.id} className="grid md:grid-cols-[240px_1fr] gap-4 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                        <div>
                          <div className="font-semibold text-gray-900 flex items-center gap-2">
                            {row.label || row.key}
                            {isDirty && <span className="inline-block w-2 h-2 rounded-full bg-amber-400" title="Unsaved" />}
                          </div>
                          <div className="text-xs text-gray-500 mt-1 font-mono">{row.key}</div>
                        </div>
                        {inputFor(row)}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default SiteContentTab;
