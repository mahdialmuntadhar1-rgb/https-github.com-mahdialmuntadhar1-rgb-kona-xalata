import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { supabase } from '@/src/lib/supabase';
import { User } from '@supabase/supabase-js';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'mahdialmuntadhar1@gmail.com';

export const ProtectedRoute: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>;

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="glass p-8 rounded-3xl max-w-md w-full text-center space-y-4">
          <h1 className="text-3xl font-bold text-red-500">403 Forbidden</h1>
          <p className="text-text-muted">You do not have permission to access the admin panel.</p>
          <button 
            onClick={() => supabase.auth.signOut()}
            className="w-full py-3 gold-gradient text-background font-bold rounded-xl"
          >
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return <Outlet />;
};
