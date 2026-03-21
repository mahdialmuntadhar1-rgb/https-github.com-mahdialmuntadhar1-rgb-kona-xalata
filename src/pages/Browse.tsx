import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Filter, Star, MapPin, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase, Business } from '@/src/lib/supabase';
import { GOVERNORATES, CATEGORIES, cn } from '@/src/lib/utils';

export const Browse: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  const page = parseInt(searchParams.get('page') || '1');
  const category = searchParams.get('category') || '';
  const governorate = searchParams.get('governorate') || '';
  const sort = searchParams.get('sort') || 'rating';

  const pageSize = 20;

  useEffect(() => {
    async function fetchBusinesses() {
      setLoading(true);
      let query = supabase
        .from('businesses')
        .select('*', { count: 'exact' });

      if (category) query = query.eq('category', category);
      if (governorate) query = query.eq('governorate', governorate);

      if (sort === 'rating') query = query.order('rating', { ascending: false });
      else if (sort === 'reviews') query = query.order('review_count', { ascending: false });
      else query = query.order('name_en', { ascending: true });

      const from = (page - 1) * pageSize;
      const to = from + pageSize - 1;

      const { data, count } = await query.range(from, to);

      if (data) setBusinesses(data);
      if (count !== null) setTotalCount(count);
      setLoading(false);
    }
    fetchBusinesses();
  }, [page, category, governorate, sort]);

  const updateFilter = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) newParams.set(key, value);
    else newParams.delete(key);
    newParams.set('page', '1');
    setSearchParams(newParams);
  };

  const getLocalizedName = (b: Business) => {
    if (i18n.language === 'ar') return b.name_ar || b.name_en;
    if (i18n.language === 'ku') return b.name_ku || b.name_en;
    return b.name_en;
  };

  const totalPages = Math.ceil(totalCount / pageSize);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Filter Bar */}
      <div className="glass p-6 rounded-2xl flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-2 text-gold">
          <Filter className="w-5 h-5" />
          <span className="font-bold uppercase tracking-wider text-sm">Filters</span>
        </div>

        <select
          value={category}
          onChange={(e) => updateFilter('category', e.target.value)}
          className="bg-background border border-border rounded-xl px-4 py-2 outline-none focus:border-gold transition-all text-sm min-w-[150px]"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map(cat => (
            <option key={cat.id} value={cat.id}>{t(`categories.${cat.id}`)}</option>
          ))}
        </select>

        <select
          value={governorate}
          onChange={(e) => updateFilter('governorate', e.target.value)}
          className="bg-background border border-border rounded-xl px-4 py-2 outline-none focus:border-gold transition-all text-sm min-w-[150px]"
        >
          <option value="">All Governorates</option>
          {GOVERNORATES.map(gov => (
            <option key={gov.name} value={gov.name}>{gov.name}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => updateFilter('sort', e.target.value)}
          className="bg-background border border-border rounded-xl px-4 py-2 outline-none focus:border-gold transition-all text-sm min-w-[150px]"
        >
          <option value="rating">Highest Rated</option>
          <option value="reviews">Most Reviewed</option>
          <option value="az">A-Z</option>
        </select>

        <div className="ml-auto text-text-muted text-sm">
          Showing {businesses.length} of {totalCount} results
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array(8).fill(0).map((_, i) => (
            <div key={i} className="h-[350px] glass rounded-2xl animate-pulse" />
          ))
        ) : businesses.length > 0 ? (
          businesses.map((b) => (
            <Link
              key={b.id}
              to={`/business/${b.id}`}
              className="glass rounded-2xl overflow-hidden group hover:border-gold transition-all flex flex-col"
            >
              <div className="h-40 relative">
                <img
                  src={b.image_url || `https://picsum.photos/seed/${b.id}/400/300`}
                  alt={b.name_en}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {b.is_verified && (
                  <div className="absolute top-3 right-3 bg-gold text-background p-1 rounded-full shadow-lg">
                    <ShieldCheck className="w-3 h-3" />
                  </div>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                      {t(`categories.${b.category}`)}
                    </span>
                    <div className="flex items-center gap-1 text-gold">
                      <Star className="w-3 h-3 fill-gold" />
                      <span className="text-xs font-bold">{b.rating}</span>
                    </div>
                  </div>
                  <h3 className="font-bold line-clamp-1">{getLocalizedName(b)}</h3>
                  <div className="flex items-center gap-2 text-text-muted text-xs">
                    <MapPin className="w-3 h-3" />
                    <span>{b.city}, {b.governorate}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full py-20 text-center space-y-4">
            <div className="w-20 h-20 bg-card rounded-full flex items-center justify-center mx-auto">
              <Filter className="w-10 h-10 text-text-muted" />
            </div>
            <h3 className="text-xl font-bold">No businesses found</h3>
            <p className="text-text-muted">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-8">
          <button
            disabled={page === 1}
            onClick={() => updateFilter('page', (page - 1).toString())}
            className="p-2 glass rounded-lg disabled:opacity-50 hover:text-gold transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => updateFilter('page', p.toString())}
              className={cn(
                "w-10 h-10 rounded-lg font-bold transition-all",
                page === p ? "gold-gradient text-background" : "glass hover:text-gold"
              )}
            >
              {p}
            </button>
          ))}
          <button
            disabled={page === totalPages}
            onClick={() => updateFilter('page', (page + 1).toString())}
            className="p-2 glass rounded-lg disabled:opacity-50 hover:text-gold transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
