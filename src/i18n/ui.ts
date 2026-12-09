/**
 * All interface strings. English is the source of truth for the key set:
 * the Arabic dictionary must supply every key or `astro check` fails.
 * To add a string: add the key to `en`, then the same key to `ar`.
 */
export const locales = ['ar', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ar';

export const localeMeta: Record<Locale, { dir: 'rtl' | 'ltr'; htmlLang: string; ogLocale: string }> = {
  ar: { dir: 'rtl', htmlLang: 'ar', ogLocale: 'ar_SA' },
  en: { dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US' },
};

const en = {
  'meta.home.title': 'Abdullah Alhazmi | Freelance websites, apps and strategy',
  'meta.home.description': 'Freelance websites, online stores, apps and strategy work for businesses in Saudi Arabia.',
  'a11y.skip': 'Skip to content',
  'nav.label': 'Main',
  'nav.work': 'Work',
  'nav.services': 'Services',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'lang.switch.short': 'عربي',
  'lang.switch.label': 'التبديل إلى العربية',
  'home.heading': 'Abdullah Alhazmi',
  'project.back': 'All work',
  'project.tags.label': 'Tags',
  'project.links.label': 'Project links',
  'footer.copyright': '© 2026 Abdullah Alhazmi',
  'footer.available': 'Available for new projects',
} as const;

export type UIKey = keyof typeof en;

const ar: Record<UIKey, string> = {
  'meta.home.title': 'عبدالله الحازمي | مواقع وتطبيقات واستراتيجية للأعمال',
  'meta.home.description': 'أبني مواقع ومتاجر إلكترونية وتطبيقات للأعمال في السعودية، وأقدّم عملاً استراتيجياً مستقلاً.',
  'a11y.skip': 'تخطَّ إلى المحتوى',
  'nav.label': 'القائمة الرئيسية',
  'nav.work': 'أعمالي',
  'nav.services': 'الخدمات',
  'nav.about': 'نبذة',
  'nav.contact': 'تواصل',
  'lang.switch.short': 'EN',
  'lang.switch.label': 'Switch to English',
  'home.heading': 'عبدالله الحازمي',
  'project.back': 'كل الأعمال',
  'project.tags.label': 'الوسوم',
  'project.links.label': 'روابط المشروع',
  'footer.copyright': '© ٢٠٢٦ عبدالله الحازمي',
  'footer.available': 'متاح لمشاريع جديدة',
};

export const ui: Record<Locale, Record<UIKey, string>> = { en, ar };

/** Typed translation helper: `const t = useTranslations(locale); t('nav.work')`. */
export function useTranslations(locale: Locale) {
  return (key: UIKey): string => ui[locale][key];
}
