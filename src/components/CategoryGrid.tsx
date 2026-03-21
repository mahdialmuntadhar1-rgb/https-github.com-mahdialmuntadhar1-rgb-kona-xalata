import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Language } from '../types'
import { t } from '../lib/translations'

const CATEGORIES = [
  { id: 'Restaurant',          icon: '🍽️', label: { en: 'Restaurants',        ar: 'مطاعم',              ku: 'چێشتخانەکان' } },
  { id: 'Café',                icon: '☕', label: { en: 'Cafes',               ar: 'مقاهي',              ku: 'کافێکان' } },
  { id: 'Fast Food',           icon: '🍔', label: { en: 'Fast Food',           ar: 'وجبات سريعة',        ku: 'خواردنی خێرا' } },
  { id: 'Supermarket',         icon: '🛒', label: { en: 'Supermarkets',        ar: 'سوبرماركت',          ku: 'سوپەرمارکت' } },
  { id: 'General Store',       icon: '🏪', label: { en: 'General Stores',      ar: 'محلات عامة',         ku: 'دوکانی گشتی' } },
  { id: 'Convenience Store',   icon: '🏬', label: { en: 'Convenience Stores',  ar: 'متاجر صغيرة',        ku: 'دوکانی بچووک' } },
  { id: 'Clothing',            icon: '👗', label: { en: 'Clothing',            ar: 'ملابس',              ku: 'جلوبەرگ' } },
  { id: 'Shoes',               icon: '👟', label: { en: 'Shoes',               ar: 'أحذية',              ku: 'پێڵاو' } },
  { id: 'Electronics',         icon: '📱', label: { en: 'Electronics',         ar: 'إلكترونيات',         ku: 'ئەلیکترۆنیک' } },
  { id: 'Mobile Phones',       icon: '📲', label: { en: 'Mobile Phones',       ar: 'هواتف',              ku: 'مۆبایل' } },
  { id: 'Computer',            icon: '💻', label: { en: 'Computers',           ar: 'حواسيب',             ku: 'کۆمپیوتەر' } },
  { id: 'Internet Cafe',       icon: '🌐', label: { en: 'Internet Cafes',      ar: 'مقاهي الإنترنت',     ku: 'ئینتەرنێت کافێ' } },
  { id: 'Pharmacy',            icon: '💊', label: { en: 'Pharmacies',          ar: 'صيدليات',            ku: 'دەرمانخانە' } },
  { id: 'Hospital',            icon: '🏥', label: { en: 'Hospitals',           ar: 'مستشفيات',           ku: 'نەخۆشخانە' } },
  { id: 'Clinic',              icon: '🩺', label: { en: 'Clinics',             ar: 'عيادات',             ku: 'کلینیک' } },
  { id: 'Hospitality',         icon: '🏨', label: { en: 'Hotels',              ar: 'فنادق',              ku: 'ئۆتێل' } },
  { id: 'Bank',                icon: '🏦', label: { en: 'Banks',               ar: 'بنوك',               ku: 'بانک' } },
  { id: 'Currency Exchange',   icon: '💱', label: { en: 'Currency Exchange',   ar: 'صرافة',              ku: 'گۆڕینی دراو' } },
  { id: 'Car',                 icon: '🚗', label: { en: 'Car Services',        ar: 'خدمات السيارات',     ku: 'خزمەتی ئۆتۆمبێل' } },
  { id: 'Car Rental',          icon: '🔑', label: { en: 'Car Rental',          ar: 'تأجير سيارات',       ku: 'کرێی ئۆتۆمبێل' } },
  { id: 'Fuel Station',        icon: '⛽', label: { en: 'Fuel Stations',       ar: 'محطات وقود',         ku: 'بنزینخانە' } },
  { id: 'School',              icon: '🎓', label: { en: 'Schools',             ar: 'مدارس',              ku: 'قوتابخانە' } },
  { id: 'College',             icon: '🏫', label: { en: 'Colleges',            ar: 'كليات',              ku: 'کۆلێژ' } },
  { id: 'University',          icon: '🎓', label: { en: 'Universities',        ar: 'جامعات',             ku: 'زانکۆ' } },
  { id: 'Bakery',              icon: '🥐', label: { en: 'Bakeries',            ar: 'مخابز',              ku: 'نانوایی' } },
  { id: 'Beauty',              icon: '💅', label: { en: 'Beauty',              ar: 'تجميل',              ku: 'جوانکاری' } },
  { id: 'Cosmetics',           icon: '🧴', label: { en: 'Cosmetics',           ar: 'مستحضرات تجميل',     ku: 'کۆزمەتیک' } },
  { id: 'Hairdresser',         icon: '✂️', label: { en: 'Hairdressers',        ar: 'حلاقون',             ku: 'سەروبەر' } },
  { id: 'Sports',              icon: '💪', label: { en: 'Gyms & Sports',       ar: 'رياضة وصالات',       ku: 'وەرزش و جیم' } },
  { id: 'Furniture',           icon: '🛋️', label: { en: 'Furniture',           ar: 'أثاث',               ku: 'کەلوپەل' } },
  { id: 'Hardware',            icon: '🔧', label: { en: 'Hardware',            ar: 'أدوات',              ku: 'ئامێرەکان' } },
  { id: 'Electrical',          icon: '⚡', label: { en: 'Electrical',          ar: 'كهرباء',             ku: 'کارەبا' } },
  { id: 'Books',               icon: '📚', label: { en: 'Books',               ar: 'كتب',                ku: 'کتێب' } },
  { id: 'Library',             icon: '📖', label: { en: 'Libraries',           ar: 'مكتبات',             ku: 'پەرتووکخانە' } },
  { id: 'Gift',                icon: '🎁', label: { en: 'Gifts',               ar: 'هدايا',              ku: 'دیاری' } },
  { id: 'Butcher',             icon: '🥩', label: { en: 'Butchers',            ar: 'لحامون',             ku: 'قەسابخانە' } },
  { id: 'Confectionery',       icon: '🍬', label: { en: 'Confectionery',       ar: 'حلويات',             ku: 'شیرینی' } },
  { id: 'Mall',                icon: '🏙️', label: { en: 'Malls',               ar: 'مراكز تجارية',       ku: 'مۆڵ' } },
  { id: 'Travel Agency',       icon: '✈️', label: { en: 'Travel Agencies',     ar: 'وكالات سفر',         ku: 'ئەژانسی گەشت' } },
  { id: 'Laundry',             icon: '👕', label: { en: 'Laundry',             ar: 'مغاسل',              ku: 'جلشۆرخانە' } },
]

interface CategoryGridProps {
  selectedCategory: string
  selectedGovernorate: string
  language: Language
  onCategoryChange: (category: string) => void
}

export function CategoryGrid({ selectedCategory, selectedGovernorate, language, onCategoryChange }: CategoryGridProps) {
  const [counts, setCounts] = useState<Record<string, number>>({})

  useEffect(() => {
    async function fetchCounts() {
      const results = await Promise.all(
        CATEGORIES.map(async cat => {
          let query = supabase
            .from('businesses')
            .select('*', { count: 'exact', head: true })
            .eq('category', cat.id)
            .neq('name', 'Unknown')
            .not('name', 'is', null)
            .neq('name', '')

          if (selectedGovernorate && selectedGovernorate !== 'all') {
            query = query.eq('governorate', selectedGovernorate)
          }

          const { count } = await query
          return { id: cat.id, count: count || 0 }
        })
      )
      const map: Record<string, number> = {}
      results.forEach(r => { map[r.id] = r.count })
      setCounts(map)
    }
    fetchCounts()
  }, [selectedGovernorate])

  const visibleCategories = CATEGORIES.filter(cat => (counts[cat.id] ?? 1) > 0)

  return (
    <section className="px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-white mb-6">{t(language, 'exploreCategories')}</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {visibleCategories.map(cat => {
            const isSelected = selectedCategory === cat.id
            const label = language === 'ar' ? cat.label.ar : language === 'ku' ? cat.label.ku : cat.label.en
            const count = counts[cat.id]

            return (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(isSelected ? 'all' : cat.id)}
                className="group relative p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all duration-200 cursor-pointer text-center"
                style={isSelected
                  ? {
                      background: 'linear-gradient(135deg, rgba(108,99,255,0.3), rgba(255,107,157,0.3))',
                      borderColor: 'rgba(108,99,255,0.6)',
                      boxShadow: '0 0 30px rgba(108,99,255,0.3)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.05)',
                      borderColor: 'rgba(255,255,255,0.1)',
                    }
                }
              >
                <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{cat.icon}</span>
                <div>
                  <p className="text-xs font-semibold text-white leading-tight">{label}</p>
                  {count !== undefined && (
                    <p className="text-xs text-white/50 mt-0.5">{count.toLocaleString()}</p>
                  )}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
