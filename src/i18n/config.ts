import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "nav": {
        "home": "Home",
        "browse": "Browse",
        "search": "Search",
        "admin": "Admin"
      },
      "home": {
        "hero_title": "Discover Iraq's Business Landscape",
        "hero_subtitle": "The most comprehensive directory for businesses across all 18 governorates.",
        "search_placeholder": "Search for businesses, services, or categories...",
        "featured": "Featured Businesses",
        "categories": "Popular Categories",
        "governorates": "Explore by Governorate",
        "ai_events": "AI-Curated Events & News"
      },
      "categories": {
        "restaurants": "Restaurants",
        "hotels": "Hotels",
        "healthcare": "Healthcare",
        "retail": "Retail",
        "services": "Services",
        "technology": "Technology",
        "education": "Education",
        "finance": "Finance",
        "construction": "Construction",
        "automotive": "Automotive",
        "beauty": "Beauty & Spa",
        "entertainment": "Entertainment"
      },
      "business": {
        "verified": "Verified",
        "rating": "Rating",
        "reviews": "Reviews",
        "contact": "Contact Information",
        "about": "About",
        "related": "Related Businesses",
        "call": "Call",
        "directions": "Directions",
        "website": "Website",
        "share": "Share"
      }
    }
  },
  ar: {
    translation: {
      "nav": {
        "home": "الرئيسية",
        "browse": "تصفح",
        "search": "بحث",
        "admin": "لوحة التحكم"
      },
      "home": {
        "hero_title": "اكتشف المشهد التجاري في العراق",
        "hero_subtitle": "الدليل الأكثر شمولاً للأعمال التجارية في جميع المحافظات الـ 18.",
        "search_placeholder": "ابحث عن الشركات أو الخدمات أو الفئات...",
        "featured": "شركات مميزة",
        "categories": "الفئات الشائعة",
        "governorates": "استكشف حسب المحافظة",
        "ai_events": "أحداث وأخبار منسقة بالذكاء الاصطناعي"
      },
      "categories": {
        "restaurants": "مطاعم",
        "hotels": "فنادق",
        "healthcare": "رعاية صحية",
        "retail": "تجارة التجزئة",
        "services": "خدمات",
        "technology": "تكنولوجيا",
        "education": "تعليم",
        "finance": "مالية",
        "construction": "بناء",
        "automotive": "سيارات",
        "beauty": "تجميل وسبا",
        "entertainment": "ترفيه"
      },
      "business": {
        "verified": "موثق",
        "rating": "التقييم",
        "reviews": "المراجعات",
        "contact": "معلومات الاتصال",
        "about": "حول",
        "related": "شركات ذات صلة",
        "call": "اتصال",
        "directions": "الاتجاهات",
        "website": "الموقع",
        "share": "مشاركة"
      }
    }
  },
  ku: {
    translation: {
      "nav": {
        "home": "سەرەکی",
        "browse": "گەڕان",
        "search": "پشکنین",
        "admin": "بەڕێوەبردن"
      },
      "home": {
        "hero_title": "دیمەنی بازرگانی عێراق بدۆزەرەوە",
        "hero_subtitle": "گشتگیرترین ڕێبەر بۆ کارە بازرگانییەکان لە هەموو ١٨ پارێزگاکەدا.",
        "search_placeholder": "بگەڕێ بۆ کۆمپانیا، خزمەتگوزاری یان جۆرەکان...",
        "featured": "کارە دیارەکان",
        "categories": "جۆرە باوەکان",
        "governorates": "بەپێی پارێزگا بگەڕێ",
        "ai_events": "ڕووداو و هەواڵەکان بە زیرەکی دەستکرد"
      },
      "categories": {
        "restaurants": "چێشتخانەکان",
        "hotels": "هوتێلەکان",
        "healthcare": "تەندروستی",
        "retail": "کۆفرۆشی",
        "services": "خزمەتگوزارییەکان",
        "technology": "تەکنەلۆژیا",
        "education": "پەروەردە",
        "finance": "دارایی",
        "construction": "بیناسازی",
        "automotive": "ئۆتۆمبێل",
        "beauty": "جوانی و سپا",
        "entertainment": "کات بەسەربردن"
      },
      "business": {
        "verified": "پەسەندکراو",
        "rating": "پلەبەندی",
        "reviews": "بۆچوونەکان",
        "contact": "زانیاری پەیوەندی",
        "about": "دەربارە",
        "related": "کارە پەیوەندیدارەکان",
        "call": "پەیوەندی",
        "directions": "ئاراستەکان",
        "website": "ماڵپەڕ",
        "share": "هاوبەشکردن"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
