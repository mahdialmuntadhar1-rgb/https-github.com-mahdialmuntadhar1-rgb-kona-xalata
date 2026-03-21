import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, TrendingUp, MapPin, Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { GOVERNORATES, CATEGORIES } from '@/src/lib/utils';
import { supabase, Business } from '@/src/lib/supabase';
import * as Icons from 'lucide-react';

export const Home: React.FC = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featured, setFeatured] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFeatured() {
      const { data } = await supabase
        .from('businesses')
        .select('*')
        .eq('is_featured', true)
        .limit(6);
      if (data) setFeatured(data);
      setLoading(false);
    }
    fetchFeatured();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const getLocalizedName = (b: Business) => {
    if (i18n.language === 'ar') return b.name_ar || b.name_en;
    if (i18n.language === 'ku') return b.name_ku || b.name_en;
    return b.name_en;
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1545562091-20556c66b1f8?q=80&w=2070&auto=format&fit=crop"
            alt="Iraq Landscape"
            className="w-full h-full object-cover opacity-30 scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        </div>

        <div className="relative z-10 max-w-4xl w-full text-center space-y-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-bold gold-text-gradient leading-tight"
          >
            {t('home.hero_title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto"
          >
            {t('home.hero_subtitle')}
          </motion.p>

          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSearch}
            className="relative max-w-2xl mx-auto"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted w-6 h-6" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('home.search_placeholder')}
              className="w-full h-16 pl-14 pr-6 rounded-2xl glass outline-none focus:border-gold transition-all text-lg"
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-6 gold-gradient rounded-xl text-background font-bold hover:opacity-90 transition-opacity"
            >
              {t('nav.search')}
            </button>
          </motion.form>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="text-gold w-6 h-6" />
            {t('home.categories')}
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = (Icons as any)[cat.icon];
            return (
              <Link
                key={cat.id}
                to={`/browse?category=${cat.id}`}
                className="glass p-6 rounded-2xl flex flex-col items-center gap-4 hover:border-gold transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                  <Icon className="text-gold w-6 h-6" />
                </div>
                <span className="font-medium text-sm text-center">{t(`categories.${cat.id}`)}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Businesses */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Star className="text-gold w-6 h-6 fill-gold" />
            {t('home.featured')}
          </h2>
          <Link to="/browse?featured=true" className="text-gold text-sm flex items-center gap-1 hover:underline">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="min-w-[300px] h-[400px] glass rounded-2xl animate-pulse" />
            ))
          ) : (
            featured.map((b) => (
              <Link
                key={b.id}
                to={`/business/${b.id}`}
                className="min-w-[300px] glass rounded-2xl overflow-hidden group hover:border-gold transition-all"
              >
                <div className="h-48 relative">
                  <img
                    src={b.image_url || `https://picsum.photos/seed/${b.id}/400/300`}
                    alt={b.name_en}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {b.is_verified && (
                    <div className="absolute top-4 right-4 bg-gold text-background p-1 rounded-full shadow-lg">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-gold">
                      {t(`categories.${b.category}`)}
                    </span>
                    <div className="flex items-center gap-1 text-gold">
                      <Star className="w-4 h-4 fill-gold" />
                      <span className="text-sm font-bold">{b.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold line-clamp-1">{getLocalizedName(b)}</h3>
                  <div className="flex items-center gap-2 text-text-muted text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{b.city}, {b.governorate}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* Governorates Grid */}
      <section className="max-w-7xl mx-auto px-4 space-y-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <MapPin className="text-gold w-6 h-6" />
          {t('home.governorates')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GOVERNORATES.map((gov) => (
            <Link
              key={gov.name}
              to={`/browse?governorate=${gov.name}`}
              className="glass p-4 rounded-xl flex items-center gap-3 hover:bg-white/5 transition-colors"
            >
              <span className="text-2xl">{gov.emoji}</span>
              <div className="flex flex-col">
                <span className="font-bold text-sm">
                  {i18n.language === 'ar' ? gov.name_ar : i18n.language === 'ku' ? gov.name_ku : gov.name}
                </span>
                <span className="text-[10px] text-text-muted">Explore</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};
