import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Search, Home, Map, User, Globe } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n, t } = useTranslation();
  const location = useLocation();
  const isRTL = i18n.language === 'ar' || i18n.language === 'ku';

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language, isRTL]);

  const navItems = [
    { path: '/', icon: Home, label: t('nav.home') },
    { path: '/browse', icon: Map, label: t('nav.browse') },
    { path: '/search', icon: Search, label: t('nav.search') },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Desktop Header */}
      <header className="hidden md:flex h-20 items-center justify-between px-8 glass sticky top-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 gold-gradient rounded-lg flex items-center justify-center">
            <Globe className="text-background w-6 h-6" />
          </div>
          <span className="text-2xl font-bold gold-text-gradient">Iraq Compass</span>
        </Link>

        <nav className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-gold",
                location.pathname === item.path ? "text-gold" : "text-text-muted"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <select
            value={i18n.language}
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            className="bg-card border border-border rounded-md px-2 py-1 text-sm outline-none cursor-pointer"
          >
            <option value="en">EN</option>
            <option value="ar">AR</option>
            <option value="ku">KU</option>
          </select>
          <Link to="/admin" className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <User className="w-5 h-5 text-text-muted" />
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass flex items-center justify-around z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1 transition-colors",
                isActive ? "text-gold" : "text-text-muted"
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
        <button
          onClick={() => {
            const langs = ['en', 'ar', 'ku'];
            const next = langs[(langs.indexOf(i18n.language) + 1) % langs.length];
            i18n.changeLanguage(next);
          }}
          className="flex flex-col items-center gap-1 text-text-muted"
        >
          <Globe className="w-6 h-6" />
          <span className="text-[10px] font-medium uppercase">{i18n.language}</span>
        </button>
      </nav>
    </div>
  );
};
