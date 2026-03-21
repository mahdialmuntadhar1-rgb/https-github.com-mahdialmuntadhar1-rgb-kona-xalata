import React from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Bot, Database, 
  Settings, LogOut, Globe, ChevronRight 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { supabase } from '@/src/lib/supabase';

export const AdminLayout: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/businesses', icon: Building2, label: 'Businesses' },
    { path: '/admin/agents', icon: Bot, label: 'AI Agents' },
    { path: '/admin/data-quality', icon: Database, label: 'Data Quality' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-border hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 gold-gradient rounded-lg flex items-center justify-center">
            <Globe className="text-background w-5 h-5" />
          </div>
          <span className="text-xl font-bold gold-text-gradient">Admin Panel</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                  isActive 
                    ? "bg-gold/10 text-gold border border-gold/20" 
                    : "text-text-muted hover:bg-white/5 hover:text-text-primary"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-gold" : "text-text-muted group-hover:text-text-primary")} />
                <span className="font-medium">{item.label}</span>
                {isActive && <ChevronRight className="ml-auto w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        <header className="h-16 glass border-b border-border flex items-center justify-between px-8 sticky top-0 z-40">
          <div className="flex items-center gap-2 text-sm text-text-muted">
            <Link to="/" className="hover:text-gold">Iraq Compass</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-text-primary font-medium">
              {menuItems.find(i => i.path === location.pathname)?.label || 'Admin'}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-gold uppercase tracking-wider">Super Admin</span>
              <span className="text-[10px] text-text-muted">mahdialmuntadhar1@gmail.com</span>
            </div>
            <div className="w-10 h-10 rounded-full glass border border-gold/20 flex items-center justify-center">
              <User className="w-5 h-5 text-gold" />
            </div>
          </div>
        </header>

        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const User = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);
