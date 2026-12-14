import { IconName } from './icon';

/* =========================================================
   EDIT YOUR INFO HERE
   Every text has an English, French and Arabic version.
   ========================================================= */

export type Lang = 'en' | 'fr' | 'ar';
export type Text = Record<Lang, string>;

export const LANGS: { code: Lang; label: string; name: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'EN', name: 'English', dir: 'ltr' },
  { code: 'fr', label: 'FR', name: 'Français', dir: 'ltr' },
  { code: 'ar', label: 'ع', name: 'العربية', dir: 'rtl' },
];

export const PROFILE = {
  name: 'Mohamed Amine Nasfi',
  initials: 'MA',
  photo: 'avatar.jpg', // in the "public" folder: replace that file to change your photo
  stack: 'React · Next.js · NestJS · Flutter', // same key tech as the portfolio
  available: true, // shows the green "Open to freelance" badge
  role: {
    en: 'Full-Stack & Mobile Developer',
    fr: 'Développeur Full-Stack & Mobile',
    ar: 'مطوّر Full-Stack وتطبيقات الجوال',
  } as Text,
  /** shown on the back of the intro card, under your role (from the portfolio) */
  tag: {
    en: 'Engineering digital products from concept to production.',
    fr: 'Des produits digitaux, du concept à la production.',
    ar: 'أطوّر منتجات رقمية من الفكرة إلى الإطلاق.',
  } as Text,
  bio: {
    en: 'Turning coffee into code and bugs into features.',
    fr: 'Je transforme le café en code et les bugs en fonctionnalités.',
    ar: 'أحوّل القهوة إلى كود والأخطاء إلى ميزات.',
  } as Text,
};

/** Interface text */
export const UI = {
  available: { en: 'Open to freelance', fr: 'Disponible en freelance', ar: 'متاح للعمل الحر' } as Text,
  credit: { en: 'Designed & built by', fr: 'Conçu & développé par', ar: 'تصميم وتطوير' } as Text,
  socials: { en: 'Social profiles', fr: 'Réseaux sociaux', ar: 'الشبكات الاجتماعية' } as Text,
  links: { en: 'Links', fr: 'Liens', ar: 'الروابط' } as Text,
  language: { en: 'Language', fr: 'Langue', ar: 'اللغة' } as Text,
  toLight: { en: 'Switch to light theme', fr: 'Passer au thème clair', ar: 'التبديل إلى الوضع الفاتح' } as Text,
  toDark: { en: 'Switch to dark theme', fr: 'Passer au thème sombre', ar: 'التبديل إلى الوضع الداكن' } as Text,
};

export const CREDIT_URL = 'https://mohamedamine-dev.onrender.com';

export interface LinkItem {
  title: Text;
  desc: Text;
  url: string;
  icon: IconName;
}

export const LINKS: LinkItem[] = [
  {
    title: { en: 'Portfolio', fr: 'Portfolio', ar: 'معرض الأعمال' },
    desc: {
      en: 'Projects, case studies & experience',
      fr: 'Projets, études de cas & expérience',
      ar: 'مشاريع، دراسات حالة وخبرات',
    },
    url: 'https://mohamedamine-dev.onrender.com',
    icon: 'portfolio',
  },
  {
    title: { en: 'Upwork', fr: 'Upwork', ar: 'Upwork' },
    desc: { en: 'Hire me for your next project', fr: 'Engagez-moi pour votre projet', ar: 'وظّفني لمشروعك القادم' },
    url: 'https://www.upwork.com/freelancers/~017cad0a2a355873b2?mp_source=share',
    icon: 'upwork',
  },
  {
    title: { en: 'LinkedIn', fr: 'LinkedIn', ar: 'LinkedIn' },
    desc: { en: "Let's connect", fr: 'Restons connectés', ar: 'لنتواصل' },
    url: 'https://www.linkedin.com/in/mohamed-amine-nasfi',
    icon: 'linkedin',
  },
  {
    title: { en: 'GitHub', fr: 'GitHub', ar: 'GitHub' },
    desc: { en: 'Code & open-source work', fr: 'Code & projets open source', ar: 'أكواد ومشاريع مفتوحة المصدر' },
    url: 'https://github.com/medaminenasfi',
    icon: 'github',
  },
];

export interface SocialItem {
  name: Text;
  url: string;
  icon: IconName;
}

export const SOCIALS: SocialItem[] = [
  { name: { en: 'Email', fr: 'E-mail', ar: 'البريد الإلكتروني' }, url: 'mailto:medaminenasfy@gmail.com', icon: 'mail' },
  { name: { en: 'Call', fr: 'Appeler', ar: 'اتصال' }, url: 'tel:+21627711810', icon: 'phone' },
  { name: { en: 'WhatsApp', fr: 'WhatsApp', ar: 'واتساب' }, url: 'https://wa.me/21627711810', icon: 'whatsapp' },
  // Instagram: remove the // below and put your username to show it
  // { name: { en: 'Instagram', fr: 'Instagram', ar: 'إنستغرام' }, url: 'https://instagram.com/YOUR_USERNAME', icon: 'instagram' },
  { name: { en: 'Upwork', fr: 'Upwork', ar: 'Upwork' }, url: 'https://www.upwork.com/freelancers/~017cad0a2a355873b2?mp_source=share', icon: 'upwork' },
  { name: { en: 'GitHub', fr: 'GitHub', ar: 'GitHub' }, url: 'https://github.com/medaminenasfi', icon: 'github' },
  { name: { en: 'LinkedIn', fr: 'LinkedIn', ar: 'LinkedIn' }, url: 'https://www.linkedin.com/in/mohamed-amine-nasfi', icon: 'linkedin' },
];
