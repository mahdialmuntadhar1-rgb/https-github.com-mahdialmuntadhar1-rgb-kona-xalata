import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, Database, 
  Key, Globe, ShieldCheck, Save,
  RefreshCw, ExternalLink
} from 'lucide-react';
import { toast } from 'react-hot-toast';

export const Settings: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Settings saved successfully');
    }, 1000);
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <SettingsIcon className="text-gold w-8 h-8" />
          System Settings
        </h2>
        <button 
          onClick={handleSave}
          disabled={loading}
          className="px-6 py-2 gold-gradient text-background rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* Supabase Config */}
        <section className="glass p-8 rounded-3xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Database className="text-gold w-6 h-6" />
              Supabase Connection
            </h3>
            <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold uppercase">
              <ShieldCheck className="w-4 h-4" />
              Connected
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Project URL</label>
              <input 
                type="text" 
                readOnly 
                value={import.meta.env.VITE_SUPABASE_URL || 'https://xxx.supabase.co'}
                className="w-full h-11 px-4 bg-background border border-border rounded-xl text-sm font-mono text-text-muted"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Anon Key</label>
              <input 
                type="password" 
                readOnly 
                value="••••••••••••••••"
                className="w-full h-11 px-4 bg-background border border-border rounded-xl text-sm font-mono text-text-muted"
              />
            </div>
          </div>
        </section>

        {/* AI Config */}
        <section className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Key className="text-gold w-6 h-6" />
            AI & API Configuration
          </h3>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted">Gemini API Key</label>
              <div className="flex gap-3">
                <input 
                  type="password" 
                  readOnly 
                  value="••••••••••••••••"
                  className="flex-1 h-11 px-4 bg-background border border-border rounded-xl text-sm font-mono text-text-muted"
                />
                <button className="px-4 py-2 glass rounded-xl text-xs font-bold hover:text-gold transition-colors">
                  Rotate Key
                </button>
              </div>
              <p className="text-[10px] text-text-muted">Used for AI agents and content curation.</p>
            </div>

            <div className="p-4 bg-gold/5 border border-gold/20 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                  <Globe className="text-gold w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Vercel Deployment</p>
                  <p className="text-xs text-text-muted">Production build is active.</p>
                </div>
              </div>
              <a href="#" className="text-gold text-xs font-bold flex items-center gap-1 hover:underline">
                View Status <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </section>

        {/* Language Settings */}
        <section className="glass p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Globe className="text-gold w-6 h-6" />
            Localization
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-border/50">
              <div>
                <p className="font-bold text-sm">Default Language</p>
                <p className="text-xs text-text-muted">The language shown to new visitors.</p>
              </div>
              <select className="bg-background border border-border rounded-lg px-3 py-1 text-sm outline-none">
                <option>English</option>
                <option>Arabic</option>
                <option>Kurdish</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-border/50">
              <div>
                <p className="font-bold text-sm">Auto-RTL</p>
                <p className="text-xs text-text-muted">Automatically switch layout direction.</p>
              </div>
              <div className="w-12 h-6 bg-gold rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-background rounded-full shadow-sm" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
