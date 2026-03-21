import React, { useState, useEffect } from 'react';
import { 
  Building2, ShieldCheck, Map, Users, 
  TrendingUp, AlertCircle, CheckCircle2, Clock 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell, PieChart, Pie 
} from 'recharts';
import { Link } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    verified: 0,
    unverified: 0,
    byGovernorate: [] as any[],
  });
  const [recent, setRecent] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const [allRes, recentRes] = await Promise.all([
        supabase.from('businesses').select('governorate, is_verified'),
        supabase.from('businesses').select('*').order('created_at', { ascending: false }).limit(5)
      ]);

      if (allRes.data) {
        const total = allRes.data.length;
        const verified = allRes.data.filter(b => b.is_verified).length;
        
        const govMap = allRes.data.reduce((acc: any, b) => {
          acc[b.governorate] = (acc[b.governorate] || 0) + 1;
          return acc;
        }, {});

        const byGovernorate = Object.entries(govMap).map(([name, count]) => ({ name, count }))
          .sort((a, b) => (b.count as number) - (a.count as number))
          .slice(0, 8);

        setStats({
          total,
          verified,
          unverified: total - verified,
          byGovernorate
        });
      }

      if (recentRes.data) setRecent(recentRes.data);
      setLoading(false);
    }
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Businesses', value: stats.total, icon: Building2, color: 'text-blue-400' },
    { label: 'Verified', value: stats.verified, icon: ShieldCheck, color: 'text-emerald-400' },
    { label: 'Unverified', value: stats.unverified, icon: AlertCircle, color: 'text-amber-400' },
    { label: 'Governorates', value: 18, icon: Map, color: 'text-gold' },
  ];

  if (loading) return <div className="animate-pulse space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {Array(4).fill(0).map((_, i) => <div key={i} className="h-32 glass rounded-2xl" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="h-96 glass rounded-3xl" />
      <div className="h-96 glass rounded-3xl" />
    </div>
  </div>;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="glass p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className={cn("p-3 rounded-xl bg-white/5", card.color)}>
                  <Icon className="w-6 h-6" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-text-muted text-sm font-medium">{card.label}</p>
                <p className="text-3xl font-bold">{card.value.toLocaleString()}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Businesses by Governorate</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.byGovernorate}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2D52" vertical={false} />
                <XAxis dataKey="name" stroke="#8A9BB5" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#8A9BB5" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F1629', border: '1px solid #1E2D52', borderRadius: '12px' }}
                  itemStyle={{ color: '#D4A853' }}
                />
                <Bar dataKey="count" fill="#D4A853" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Additions */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">Recent Additions</h3>
          <div className="space-y-4">
            {recent.map((b) => (
              <div key={b.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-border/50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden">
                    <img src={b.image_url || `https://picsum.photos/seed/${b.id}/100/100`} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{b.name_en}</p>
                    <p className="text-xs text-text-muted">{b.city}, {b.governorate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-gold text-xs font-bold mb-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(b.created_at).toLocaleDateString()}</span>
                  </div>
                  {b.is_verified ? (
                    <span className="text-[10px] bg-emerald-400/10 text-emerald-400 px-2 py-0.5 rounded-full font-bold uppercase">Verified</span>
                  ) : (
                    <span className="text-[10px] bg-amber-400/10 text-amber-400 px-2 py-0.5 rounded-full font-bold uppercase">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <Link to="/admin/businesses" className="block text-center text-gold text-sm font-bold hover:underline">
            View All Businesses
          </Link>
        </div>
      </div>
    </div>
  );
};
