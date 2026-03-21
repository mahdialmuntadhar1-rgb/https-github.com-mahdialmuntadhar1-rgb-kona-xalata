import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Star, MapPin, Phone, Globe, Share2, ArrowLeft,
  ShieldCheck, MessageSquare, Info, Navigation
} from 'lucide-react';
import { supabase, Business, Review } from '@/src/lib/supabase';
import { cn } from '@/src/lib/utils';

export const BusinessDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [business, setBusiness] = useState<Business | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!id) return;
      setLoading(true);

      const { data: b } = await supabase
        .from('businesses')
        .select('*')
        .eq('id', id)
        .single();

      if (b) {
        setBusiness(b);
        const [reviewsRes, relatedRes] = await Promise.all([
          supabase.from('reviews').select('*').eq('business_id', id).order('created_at', { ascending: false }),
          supabase.from('businesses').select('*').eq('category', b.category).neq('id', id).limit(3)
        ]);
        if (reviewsRes.data) setReviews(reviewsRes.data);
        if (relatedRes.data) setRelated(relatedRes.data);
      }
      setLoading(false);
    }
    fetchData();
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-12 h-12 border-4 border-gold border-t-transparent rounded-full animate-spin" /></div>;
  if (!business) return <div className="min-h-screen flex items-center justify-center">Business not found</div>;

  const getLocalizedName = (b: Business) => {
    if (i18n.language === 'ar') return b.name_ar || b.name_en;
    if (i18n.language === 'ku') return b.name_ku || b.name_en;
    return b.name_en;
  };

  const getLocalizedDesc = (b: Business) => {
    if (i18n.language === 'ar') return b.description_ar || b.description_en;
    if (i18n.language === 'ku') return b.description_ku || b.description_en;
    return b.description_en;
  };

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <div className="relative h-[400px]">
        <img
          src={business.image_url || `https://picsum.photos/seed/${business.id}/1200/600`}
          alt={business.name_en}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <button
          onClick={() => navigate(-1)}
          className="absolute top-8 left-8 p-3 glass rounded-full hover:text-gold transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10 space-y-8">
        {/* Header Info */}
        <div className="glass p-8 rounded-3xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-gold/10 text-gold rounded-full text-xs font-bold uppercase tracking-wider">
                  {t(`categories.${business.category}`)}
                </span>
                {business.is_verified && (
                  <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                    <ShieldCheck className="w-4 h-4" />
                    {t('business.verified')}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-bold">{getLocalizedName(business)}</h1>
              <div className="flex items-center gap-6 text-text-muted">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-gold fill-gold" />
                  <span className="text-text-primary font-bold">{business.rating}</span>
                  <span>({business.review_count} {t('business.reviews')})</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{business.city}, {business.governorate}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="flex-1 md:flex-none px-6 py-3 gold-gradient text-background font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Phone className="w-5 h-5" />
                {t('business.call')}
              </button>
              <button className="flex-1 md:flex-none px-6 py-3 glass font-bold rounded-xl flex items-center justify-center gap-2 hover:border-gold transition-all">
                <Navigation className="w-5 h-5" />
                {t('business.directions')}
              </button>
              <button className="p-3 glass rounded-xl hover:text-gold transition-colors">
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <section className="glass p-8 rounded-3xl space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Info className="text-gold w-6 h-6" />
                {t('business.about')}
              </h2>
              <p className="text-text-muted leading-relaxed whitespace-pre-wrap">
                {getLocalizedDesc(business)}
              </p>
              {business.tags && (
                <div className="flex flex-wrap gap-2 pt-4">
                  {business.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-white/5 border border-border rounded-lg text-xs">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </section>

            {/* Reviews */}
            <section className="glass p-8 rounded-3xl space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <MessageSquare className="text-gold w-6 h-6" />
                  {t('business.reviews')}
                </h2>
                <button className="text-gold font-bold text-sm hover:underline">Write a Review</button>
              </div>

              <div className="space-y-6">
                {reviews.length > 0 ? (
                  reviews.map(review => (
                    <div key={review.id} className="border-b border-border last:border-0 pb-6 last:pb-0 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-bold">{review.user_name}</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "w-3 h-3",
                                i < review.rating ? "text-gold fill-gold" : "text-text-muted"
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-text-muted text-sm">{review.comment}</p>
                      <span className="text-[10px] text-text-muted uppercase">
                        {new Date(review.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-text-muted text-center py-8">No reviews yet. Be the first to review!</p>
                )}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Contact Card */}
            <section className="glass p-8 rounded-3xl space-y-6">
              <h2 className="text-xl font-bold">{t('business.contact')}</h2>
              <div className="space-y-4">
                {business.phone && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Phone className="text-gold w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Phone</p>
                      <p className="font-bold">{business.phone}</p>
                    </div>
                  </div>
                )}
                {business.website && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                      <Globe className="text-gold w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Website</p>
                      <a href={business.website} target="_blank" rel="noreferrer" className="font-bold hover:text-gold transition-colors">
                        {business.website.replace(/^https?:\/\//, '')}
                      </a>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
                    <MapPin className="text-gold w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">Address</p>
                    <p className="font-bold">{i18n.language === 'ar' ? business.address_ar : business.address_en}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Related */}
            <section className="space-y-4">
              <h2 className="text-xl font-bold">{t('business.related')}</h2>
              <div className="space-y-4">
                {related.map(r => (
                  <Link
                    key={r.id}
                    to={`/business/${r.id}`}
                    className="glass p-4 rounded-2xl flex gap-4 hover:border-gold transition-all"
                  >
                    <img
                      src={r.image_url || `https://picsum.photos/seed/${r.id}/100/100`}
                      alt={r.name_en}
                      className="w-20 h-20 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex flex-col justify-center gap-1">
                      <h3 className="font-bold text-sm line-clamp-1">{getLocalizedName(r)}</h3>
                      <div className="flex items-center gap-1 text-gold">
                        <Star className="w-3 h-3 fill-gold" />
                        <span className="text-xs font-bold">{r.rating}</span>
                      </div>
                      <span className="text-[10px] text-text-muted">{r.city}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
