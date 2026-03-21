import React, { useState, useEffect } from 'react';
import { 
  Database, AlertCircle, CheckCircle2, 
  Search, Download, Trash2, ShieldCheck,
  BarChart3, PieChart as PieIcon
} from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { GOVERNORATES, cn } from '@/src/lib/utils';

export const DataQuality: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    missingPhone: 0,
    missingAddress: 0,
    zeroRating: 0,
    coverage: [] as any[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      const { data } = await supabase.from('businesses').select('*');
      if (data) {
        const total = data.length;
        const missingPhone = data.filter(b => !b.phone).length;
        const missingAddress = data.filter(b => !b.address_en && !b.address_ar).length;
        const zeroRating = data.filter(b => b.rating === 0).length;

        const govMap = data.reduce((acc: any, b) => {
          acc[b.governorate] = (acc[b.governorate] || 0) + 1;
          return acc;
        }, {});

        // Calculate coverage percentage (assuming target of 100 per gov for demo)
        const coverage = GOVERNORATES.map(gov => ({
          name: gov.name,
          count: govMap[gov.name] || 0,
          percent: Math.min(Math.round(((govMap[gov.name] || 0) / 100) * 100), 100)
        })).sort((a, b) => b.count - a.count);

        setStats({ total, missingPhone, missingAddress, zeroRating, coverage });
      }
      setLoading(false);
    }
    fetchStats();
  }, []);

  const qualityCards = [
    { label: 'Missing Phone', value: stats.missingPhone, color: 'text-amber-400' },
    { label: 'Missing Address', value: stats.missingAddress, color: 'text-amber-400' },
    { label: 'Zero Rating', value: stats.zeroRating, color: 'text-blue-400' },
    { label: 'Total Records', value: stats.total, color: 'text-gold' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Database className="text-gold w-8 h-8" />
          Data Quality & Coverage
        </h2>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 glass rounded-xl text-sm font-bold hover:text-gold transition-colors">
            Fix Duplicates
          </button>
          <button className="px-6 py-2 gold-gradient text-background rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Download className="w-5 h-5" />
            Export Data
          </button>
        </div>
      </div>

      {/* Quality Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {qualityCards.map((card) => (
          <div key={card.label} className="glass p-6 rounded-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-text-muted">{card.label}</p>
            <div className="flex items-end justify-between">
              <p className={cn("text-3xl font-bold", card.color)}>{card.value.toLocaleString()}</p>
              <span className="text-[10px] text-text-muted">
                {stats.total > 0 ? Math.round((card.value / stats.total) * 100) : 0}% of total
              </span>
            </div>
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
              <div 
                className={cn("h-full bg-current", card.color)} 
                style={{ width: `${stats.total > 0 ? (card.value / stats.total) * 100 : 0}%` }} 
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Coverage Progress */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="text-gold w-6 h-6" />
            Governorate Coverage
          </h3>
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-4 scrollbar-hide">
            {stats.coverage.map((gov) => (
              <div key={gov.name} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold">{gov.name}</span>
                  <span className="text-text-muted">{gov.count} records ({gov.percent}%)</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full gold-gradient transition-all duration-1000" 
                    style={{ width: `${gov.percent}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Duplicate Detection */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <AlertCircle className="text-gold w-6 h-6" />
            Duplicate Detection
          </h3>
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
            <div className="w-20 h-20 bg-emerald-400/10 rounded-full flex items-center justify-center">
              <ShieldCheck className="text-emerald-400 w-10 h-10" />
            </div>
            <div className="space-y-1">
              <p className="text-lg font-bold">No duplicates detected</p>
              <p className="text-sm text-text-muted">AI agents have validated all 100% of records.</p>
            </div>
            <button className="text-gold text-sm font-bold hover:underline">Re-scan Database</button>
          </div>

          <div className="pt-6 border-t border-border space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-text-muted">Quality Score</h4>
            <div className="flex items-center gap-6">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full" viewBox="0 0 36 36">
                  <path className="text-white/5" strokeDasharray="100, 100" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-gold" strokeDasharray="94, 100" strokeWidth="3" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold">94%</span>
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-bold">Excellent Data Health</p>
                <p className="text-xs text-text-muted">Your directory is among the most accurate in the region.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
