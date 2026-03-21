import React, { useState, useEffect } from 'react';
import { 
  Search, Plus, Filter, MoreVertical, 
  ShieldCheck, ShieldAlert, Trash2, Edit2,
  ChevronLeft, ChevronRight, Download, Star
} from 'lucide-react';
import { supabase, Business } from '@/src/lib/supabase';
import { toast } from 'react-hot-toast';
import { cn } from '@/src/lib/utils';

export const BusinessManager: React.FC = () => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  
  const pageSize = 50;

  useEffect(() => {
    fetchBusinesses();
  }, [page, search]);

  async function fetchBusinesses() {
    setLoading(true);
    let query = supabase
      .from('businesses')
      .select('*', { count: 'exact' });

    if (search) {
      query = query.or(`name_en.ilike.%${search}%,city.ilike.%${search}%`);
    }

    const from = (page - 1) * pageSize;
    const { data, count } = await query
      .order('created_at', { ascending: false })
      .range(from, from + pageSize - 1);

    if (data) setBusinesses(data);
    if (count !== null) setTotal(count);
    setLoading(false);
  }

  const toggleVerify = async (id: string, current: boolean) => {
    const { error } = await supabase
      .from('businesses')
      .update({ is_verified: !current })
      .eq('id', id);

    if (error) toast.error(error.message);
    else {
      toast.success(`Business ${!current ? 'verified' : 'unverified'}`);
      fetchBusinesses();
    }
  };

  const deleteBusiness = async (id: string) => {
    if (!confirm('Are you sure you want to delete this business?')) return;
    const { error } = await supabase.from('businesses').delete().eq('id', id);
    if (error) toast.error(error.message);
    else {
      toast.success('Business deleted');
      fetchBusinesses();
    }
  };

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const bulkVerify = async () => {
    if (selected.length === 0) return;
    const { error } = await supabase
      .from('businesses')
      .update({ is_verified: true })
      .in('id', selected);
    
    if (error) toast.error(error.message);
    else {
      toast.success(`${selected.length} businesses verified`);
      setSelected([]);
      fetchBusinesses();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Business Manager</h2>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 glass rounded-xl flex items-center gap-2 text-sm font-bold hover:text-gold transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="px-6 py-2 gold-gradient text-background rounded-xl flex items-center gap-2 font-bold hover:opacity-90 transition-opacity">
            <Plus className="w-5 h-5" />
            Add Business
          </button>
        </div>
      </div>

      {/* Table Controls */}
      <div className="glass p-4 rounded-2xl flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[300px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-11 pl-12 pr-4 bg-background border border-border rounded-xl outline-none focus:border-gold transition-all"
          />
        </div>
        
        {selected.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-gold/10 border border-gold/20 rounded-xl">
            <span className="text-sm font-bold text-gold">{selected.length} selected</span>
            <div className="w-px h-4 bg-gold/20 mx-2" />
            <button onClick={bulkVerify} className="text-xs font-bold text-gold hover:underline">Verify Selected</button>
            <button className="text-xs font-bold text-red-400 hover:underline">Delete Selected</button>
          </div>
        )}

        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-text-muted">Page {page} of {Math.ceil(total / pageSize)}</span>
          <div className="flex items-center gap-1">
            <button 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="p-2 glass rounded-lg disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              disabled={page >= Math.ceil(total / pageSize)}
              onClick={() => setPage(p => p + 1)}
              className="p-2 glass rounded-lg disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-3xl overflow-hidden border border-border">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-border">
                <th className="p-4 w-12">
                  <input 
                    type="checkbox" 
                    onChange={(e) => setSelected(e.target.checked ? businesses.map(b => b.id) : [])}
                    checked={selected.length === businesses.length && businesses.length > 0}
                    className="w-4 h-4 rounded border-border bg-background text-gold focus:ring-gold" 
                  />
                </th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Business</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Category</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Location</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Rating</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Status</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted">Source</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-text-muted text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array(10).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={8} className="p-4 h-16 bg-white/5" />
                  </tr>
                ))
              ) : businesses.map((b) => (
                <tr key={b.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-4">
                    <input 
                      type="checkbox" 
                      checked={selected.includes(b.id)}
                      onChange={() => toggleSelect(b.id)}
                      className="w-4 h-4 rounded border-border bg-background text-gold focus:ring-gold" 
                    />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={b.image_url || `https://picsum.photos/seed/${b.id}/100/100`} className="w-10 h-10 rounded-lg object-cover" alt="" />
                      <div>
                        <p className="font-bold text-sm">{b.name_en}</p>
                        <p className="text-[10px] text-text-muted">{new Date(b.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-xs font-medium px-2 py-1 bg-white/5 rounded-lg border border-border/50">
                      {b.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="text-xs">
                      <p className="font-medium">{b.city}</p>
                      <p className="text-text-muted">{b.governorate}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-gold fill-gold" />
                      <span className="text-xs font-bold">{b.rating}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => toggleVerify(b.id, b.is_verified)}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all",
                        b.is_verified 
                          ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" 
                          : "bg-amber-400/10 text-amber-400 border border-amber-400/20"
                      )}
                    >
                      {b.is_verified ? <ShieldCheck className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
                      {b.is_verified ? 'Verified' : 'Pending'}
                    </button>
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] text-text-muted font-mono">{b.source || 'Manual'}</span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/5 rounded-lg text-text-muted hover:text-gold transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteBusiness(b.id)}
                        className="p-2 hover:bg-red-400/10 rounded-lg text-text-muted hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
