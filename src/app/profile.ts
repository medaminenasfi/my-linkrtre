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
  // Better: put your photo in the "public" folder as avatar.jpg and use 'avatar.jpg'
  photo:
    'https://ugc.production.linktr.ee/0d597357-c688-44c0-a367-8c4efe4326a0_linktree-cropped-8BFBE5DA-098A-4455-AB25-0097A38D816F.jpeg?io=true&size=avatar-v3_0',
  stack: 'MERN · Angular',
  available: true, // shows the green "Open to freelance" badge
  role: {
    en: 'Full-Stack Developer',
    fr: 'Développeur Full-Stack',
    ar: 'مطوّر Full-Stack',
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
    url: 'https://mohamedamine-portfolio.onrender.com',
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
  { name: { en: 'Email', fr: 'E-mail', ar: 'البريد الإلكتروني' }, url: 'mailto:YOUR_EMAIL@example.com', icon: 'mail' }, // TODO
  { name: { en: 'WhatsApp', fr: 'WhatsApp', ar: 'واتساب' }, url: 'https://wa.me/216XXXXXXXX', icon: 'whatsapp' }, // TODO: number with country code, no +
  { name: { en: 'Instagram', fr: 'Instagram', ar: 'إنستغرام' }, url: 'https://instagram.com/YOUR_USERNAME', icon: 'instagram' }, // TODO
  { name: { en: 'Upwork', fr: 'Upwork', ar: 'Upwork' }, url: 'https://www.upwork.com/freelancers/~017cad0a2a355873b2?mp_source=share', icon: 'upwork' },
  { name: { en: 'GitHub', fr: 'GitHub', ar: 'GitHub' }, url: 'https://github.com/medaminenasfi', icon: 'github' },
  { name: { en: 'LinkedIn', fr: 'LinkedIn', ar: 'LinkedIn' }, url: 'https://www.linkedin.com/in/mohamed-amine-nasfi', icon: 'linkedin' },
];
