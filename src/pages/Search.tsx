import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search as SearchIcon, MapPin, Star, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { supabase, Business } from '@/src/lib/supabase';

export const Search: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState<Business[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      handleSearch(q);
    }
  }, [searchParams]);

  const handleSearch = async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    
    // Simple search across name fields
    const { data } = await supabase
      .from('businesses')
      .select('*')
      .or(`name_en.ilike.%${searchTerm}%,name_ar.ilike.%${searchTerm}%,name_ku.ilike.%${searchTerm}%`)
      .limit(20);

    if (data) setResults(data);
    setLoading(false);
  };

  const onInputChange = (val: string) => {
    setQuery(val);
    const newParams = new URLSearchParams(searchParams);
    if (val) newParams.set('q', val);
    else newParams.delete('q');
    setSearchParams(newParams);
  };

  const getLocalizedName = (b: Business) => {
    if (i18n.language === 'ar') return b.name_ar || b.name_en;
    if (i18n.language === 'ku') return b.name_ku || b.name_en;
    return b.name_en;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
      <div className="relative">
        <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted w-8 h-8" />
        <input
          type="text"
          value={query}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={t('home.search_placeholder')}
          autoFocus
          className="w-full h-20 pl-16 pr-8 rounded-3xl glass outline-none focus:border-gold transition-all text-2xl"
        />
      </div>

      <div className="space-y-6">
        {loading ? (
          Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-32 glass rounded-2xl animate-pulse" />
          ))
        ) : results.length > 0 ? (
          results.map((b) => (
            <Link
              key={b.id}
              to={`/business/${b.id}`}
              className="glass p-6 rounded-2xl flex gap-6 hover:border-gold transition-all group"
            >
              <img
                src={b.image_url || `https://picsum.photos/seed/${b.id}/200/200`}
                alt={b.name_en}
                className="w-24 h-24 rounded-xl object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1 flex flex-col justify-center gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold group-hover:text-gold transition-colors">
                    {getLocalizedName(b)}
                  </h3>
                  {b.is_verified && <ShieldCheck className="w-5 h-5 text-gold" />}
                </div>
                <div className="flex items-center gap-4 text-text-muted text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-gold fill-gold" />
                    <span className="text-text-primary font-bold">{b.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{b.city}, {b.governorate}</span>
                  </div>
                  <span className="px-2 py-0.5 bg-white/5 rounded text-[10px] uppercase font-bold tracking-wider">
                    {t(`categories.${b.category}`)}
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : query ? (
          <div className="text-center py-20 space-y-4">
            <p className="text-xl text-text-muted">No results found for "{query}"</p>
            <p className="text-sm text-text-muted">Try searching for categories like "Restaurants" or cities like "Baghdad"</p>
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <p className="text-xl text-text-muted">Start typing to search Iraq's businesses...</p>
          </div>
        )}
      </div>
    </div>
  );
};
