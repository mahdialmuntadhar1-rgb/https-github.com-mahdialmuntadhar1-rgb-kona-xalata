import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const GOVERNORATES = [
  { name: "Baghdad", emoji: "🕌", name_ar: "بغداد", name_ku: "بەغدا" },
  { name: "Basra", emoji: "🛢", name_ar: "البصرة", name_ku: "بەسرە" },
  { name: "Erbil", emoji: "🏔", name_ar: "أربيل", name_ku: "هەولێر" },
  { name: "Sulaymaniyah", emoji: "🌿", name_ar: "السليمانية", name_ku: "سلێمانی" },
  { name: "Duhok", emoji: "🏞", name_ar: "دهوك", name_ku: "دهۆک" },
  { name: "Nineveh", emoji: "🦁", name_ar: "نينوى", name_ku: "نەینەوا" },
  { name: "Kirkuk", emoji: "⭐", name_ar: "كركوك", name_ku: "کەرکووک" },
  { name: "Karbala", emoji: "🕍", name_ar: "كربلاء", name_ku: "کەربەلا" },
  { name: "Najaf", emoji: "🌙", name_ar: "النجف", name_ku: "نەجەف" },
  { name: "Anbar", emoji: "🌅", name_ar: "الأنبار", name_ku: "ئەنبار" },
  { name: "Diyala", emoji: "🌊", name_ar: "ديالى", name_ku: "دیالە" },
  { name: "Babil", emoji: "🏛", name_ar: "بابل", name_ku: "بابل" },
  { name: "Wasit", emoji: "🌾", name_ar: "واسط", name_ku: "واست" },
  { name: "Maysan", emoji: "🐊", name_ar: "ميسان", name_ku: "مەیسان" },
  { name: "Dhi Qar", emoji: "🏺", name_ar: "ذي قار", name_ku: "زیقار" },
  { name: "Muthanna", emoji: "🌵", name_ar: "المثنى", name_ku: "موسەنا" },
  { name: "Qadisiyyah", emoji: "🐎", name_ar: "القادسية", name_ku: "قادسیە" },
  { name: "Saladin", emoji: "🏰", name_ar: "صلاح الدين", name_ku: "سەلاحەدین" },
];

export const CATEGORIES = [
  { id: "restaurants", icon: "Utensils" },
  { id: "hotels", icon: "Hotel" },
  { id: "healthcare", icon: "Stethoscope" },
  { id: "retail", icon: "ShoppingBag" },
  { id: "services", icon: "Wrench" },
  { id: "technology", icon: "Cpu" },
  { id: "education", icon: "GraduationCap" },
  { id: "finance", icon: "Wallet" },
  { id: "construction", icon: "HardHat" },
  { id: "automotive", icon: "Car" },
  { id: "beauty", icon: "Sparkles" },
  { id: "entertainment", icon: "Gamepad2" },
];
