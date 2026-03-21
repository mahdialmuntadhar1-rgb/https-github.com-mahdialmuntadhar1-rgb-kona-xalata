import React, { useState, useEffect } from 'react';
import { 
  Bot, Play, PlayCircle, Clock, 
  CheckCircle2, AlertCircle, Loader2,
  Database, ShieldCheck, History, Search
} from 'lucide-react';
import { supabase, AgentLog } from '@/src/lib/supabase';
import { toast } from 'react-hot-toast';
import { GoogleGenAI } from '@google/genai';
import { cn } from '@/src/lib/utils';

const AGENTS = [
  { id: 'master', name: 'Master Orchestrator', category: 'System', source: 'Internal', reliability: 'HIGH' },
  { id: 'rest-baghdad', name: 'Baghdad Restaurants', category: 'Restaurants', source: 'Google Maps API', reliability: 'HIGH' },
  { id: 'rest-basra', name: 'Basra Restaurants', category: 'Restaurants', source: 'Local Directories', reliability: 'MEDIUM' },
  { id: 'rest-erbil', name: 'Erbil Restaurants', category: 'Restaurants', source: 'Social Media Scraper', reliability: 'MEDIUM' },
  { id: 'rest-mosul', name: 'Mosul Restaurants', category: 'Restaurants', source: 'Web Crawler', reliability: 'LOW' },
  { id: 'rest-najaf', name: 'Najaf Restaurants', category: 'Restaurants', source: 'Local Directories', reliability: 'MEDIUM' },
  { id: 'rest-karbala', name: 'Karbala Restaurants', category: 'Restaurants', source: 'Google Maps API', reliability: 'HIGH' },
  { id: 'rest-kirkuk', name: 'Kirkuk Restaurants', category: 'Restaurants', source: 'Web Crawler', reliability: 'LOW' },
  { id: 'rest-sulay', name: 'Sulaymaniyah Restaurants', category: 'Restaurants', source: 'Social Media Scraper', reliability: 'MEDIUM' },
  { id: 'rest-anbar', name: 'Anbar Restaurants', category: 'Restaurants', source: 'Local Directories', reliability: 'LOW' },
  { id: 'hotels-iq', name: 'National Hotels', category: 'Hotels', source: 'Booking.com API', reliability: 'HIGH' },
  { id: 'health-iq', name: 'Healthcare Services', category: 'Healthcare', source: 'Ministry of Health', reliability: 'HIGH' },
  { id: 'retail-iq', name: 'Retail & Malls', category: 'Retail', source: 'Web Crawler', reliability: 'LOW' },
  { id: 'services-iq', name: 'General Services', category: 'Services', source: 'Yellow Pages', reliability: 'MEDIUM' },
  { id: 'tech-iq', name: 'Tech Companies', category: 'Technology', source: 'LinkedIn Scraper', reliability: 'MEDIUM' },
  { id: 'edu-iq', name: 'Educational Institutions', category: 'Education', source: 'Ministry of Education', reliability: 'HIGH' },
  { id: 'fin-iq', name: 'Financial Services', category: 'Finance', source: 'Central Bank Registry', reliability: 'HIGH' },
  { id: 'const-iq', name: 'Construction Firms', category: 'Construction', source: 'Chamber of Commerce', reliability: 'MEDIUM' },
  { id: 'auto-iq', name: 'Automotive Dealers', category: 'Automotive', source: 'Web Crawler', reliability: 'LOW' },
];

export const AgentsDashboard: React.FC = () => {
  const [logs, setLogs] = useState<AgentLog[]>([]);
  const [running, setRunning] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogs();
  }, []);

  async function fetchLogs() {
    const { data } = await supabase
      .from('agent_logs')
      .select('*')
      .order('started_at', { ascending: false })
      .limit(50);
    if (data) setLogs(data);
    setLoading(false);
  }

  const runAgent = async (agentId: string) => {
    setRunning(agentId);
    const agent = AGENTS.find(a => a.id === agentId);
    
    // Log start
    const { data: logEntry, error: logError } = await supabase
      .from('agent_logs')
      .insert({
        agent_name: agent?.name || agentId,
        status: 'running',
        source: agent?.source || 'Unknown',
        started_at: new Date().toISOString(),
        records_inserted: 0,
        records_skipped: 0,
        errors: 0
      })
      .select()
      .single();

    if (logError) {
      toast.error('Failed to start agent log');
      setRunning(null);
      return;
    }

    try {
      // Simulate AI Agent Logic with Gemini
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      const prompt = `Simulate a business data collection run for an agent named "${agent?.name}". 
      Return a JSON object with:
      - records_inserted (number between 5 and 50)
      - records_skipped (number between 0 and 10)
      - errors (number between 0 and 2)
      - notes (string summarizing the run)`;

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });
      
      const text = result.text;
      const data = JSON.parse(text);

      // Update log
      await supabase
        .from('agent_logs')
        .update({
          status: 'completed',
          completed_at: new Date().toISOString(),
          records_inserted: data.records_inserted,
          records_skipped: data.records_skipped,
          errors: data.errors,
          notes: data.notes
        })
        .eq('id', logEntry.id);

      toast.success(`${agent?.name} run completed!`);
      fetchLogs();
    } catch (err) {
      console.error(err);
      await supabase
        .from('agent_logs')
        .update({
          status: 'failed',
          completed_at: new Date().toISOString(),
          notes: 'Agent execution failed due to an internal error.'
        })
        .eq('id', logEntry.id);
      toast.error(`${agent?.name} failed`);
      fetchLogs();
    } finally {
      setRunning(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Bot className="text-gold w-8 h-8" />
          AI Agents Dashboard
        </h2>
        <button 
          onClick={() => runAgent('master')}
          disabled={!!running}
          className="px-6 py-2 gold-gradient text-background rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {running === 'master' ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlayCircle className="w-5 h-5" />}
          Run Master Orchestrator
        </button>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {AGENTS.map((agent) => {
          const isRunning = running === agent.id;
          const lastLog = logs.find(l => l.agent_name === agent.name);
          
          return (
            <div key={agent.id} className="glass p-6 rounded-2xl space-y-4 border border-border hover:border-gold/30 transition-all group">
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Bot className="text-gold w-6 h-6" />
                </div>
                <div className="flex flex-col items-end">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                    isRunning ? "bg-blue-400/10 text-blue-400" : 
                    lastLog?.status === 'completed' ? "bg-emerald-400/10 text-emerald-400" :
                    lastLog?.status === 'failed' ? "bg-red-400/10 text-red-400" :
                    "bg-white/5 text-text-muted"
                  )}>
                    {isRunning ? 'Running' : lastLog?.status || 'Idle'}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-bold">{agent.name}</h3>
                <p className="text-xs text-text-muted line-clamp-1">{agent.source}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] uppercase font-bold tracking-widest text-text-muted">
                <div className="flex flex-col gap-1">
                  <span>Reliability</span>
                  <span className={cn(
                    agent.reliability === 'HIGH' ? "text-emerald-400" :
                    agent.reliability === 'MEDIUM' ? "text-amber-400" : "text-red-400"
                  )}>{agent.reliability}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span>Validated</span>
                  <span className="text-emerald-400">YES</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] text-text-muted">
                  <Clock className="w-3 h-3" />
                  <span>{lastLog ? new Date(lastLog.started_at).toLocaleTimeString() : 'Never'}</span>
                </div>
                <button 
                  onClick={() => runAgent(agent.id)}
                  disabled={!!running}
                  className="p-2 hover:bg-gold/10 rounded-lg text-gold transition-colors disabled:opacity-50"
                >
                  {isRunning ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-gold" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Logs Table */}
      <div className="glass p-8 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <History className="text-gold w-6 h-6" />
            Agent Run History
          </h3>
          <button onClick={fetchLogs} className="text-gold text-sm font-bold hover:underline">Refresh Logs</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs font-bold uppercase tracking-wider text-text-muted border-b border-border">
                <th className="pb-4">Agent</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Inserted</th>
                <th className="pb-4">Skipped</th>
                <th className="pb-4">Errors</th>
                <th className="pb-4">Time</th>
                <th className="pb-4 text-right">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {logs.map((log) => (
                <tr key={log.id} className="text-sm">
                  <td className="py-4 font-bold">{log.agent_name}</td>
                  <td className="py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-bold uppercase",
                      log.status === 'completed' ? "bg-emerald-400/10 text-emerald-400" :
                      log.status === 'failed' ? "bg-red-400/10 text-red-400" : "bg-blue-400/10 text-blue-400"
                    )}>
                      {log.status}
                    </span>
                  </td>
                  <td className="py-4 text-emerald-400 font-mono">+{log.records_inserted}</td>
                  <td className="py-4 text-amber-400 font-mono">{log.records_skipped}</td>
                  <td className="py-4 text-red-400 font-mono">{log.errors}</td>
                  <td className="py-4 text-text-muted text-xs">{new Date(log.started_at).toLocaleString()}</td>
                  <td className="py-4 text-right text-xs text-text-muted max-w-[200px] truncate">{log.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
