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
  'hero.sr': 'I build websites and online stores for businesses, in Arabic and English, from first idea to launch.',
  'hero.location': 'Saudi Arabia',
  'hero.languages': 'Arabic and English',
  'availability.label': 'Available for freelance projects',
  'cta.start': 'Start a project',
  'cta.work': 'View work',
  'arrow.forward': '→',
  'island.open': 'Open',
  'work.heading': 'Showcase',
  'work.count.one': '{n} project',
  'work.count.two': '{n} projects',
  'work.count.other': '{n} projects',
  'work.filter.label': 'Filter projects',
  'section.all': 'All',
  'section.build': 'Build',
  'section.strategy': 'Strategy',
  'section.toolkit': 'Toolkit',
  'work.open': 'Open case study',
  'work.row.open': 'Open the {name} case study',
  'work.row.show': 'Show {name} in the showcase',
  'services.title.a': 'Get your business online,',
  'services.title.b': 'in Arabic and English.',
  'about.eyebrow': 'About',
  'contact.title.a': 'Have an idea?',
  'contact.title.b': 'Let’s build something together.',
  'project.back': 'All work',
  'project.tags.label': 'Tags',
  'project.links.label': 'Project links',
  'footer.copyright': '© 2026 Abdullah Alhazmi',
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
  'hero.sr': 'أبني مواقع ومتاجر إلكترونية للأعمال بالعربية والإنجليزية، من الفكرة حتى الإطلاق.',
  'hero.location': 'السعودية',
  'hero.languages': 'العربية والإنجليزية',
  'availability.label': 'متاح لمشاريع جديدة',
  'cta.start': 'ابدأ مشروعك',
  'cta.work': 'تصفّح أعمالي',
  'arrow.forward': '←',
  'island.open': 'عرض',
  'work.heading': 'معرض الأعمال',
  'work.count.one': 'مشروع واحد',
  'work.count.two': 'مشروعان',
  'work.count.other': '{n} مشاريع',
  'work.filter.label': 'تصفية المشاريع',
  'section.all': 'الكل',
  'section.build': 'تطوير',
  'section.strategy': 'استراتيجية',
  'section.toolkit': 'تحليل',
  'work.open': 'تفاصيل المشروع',
  'work.row.open': 'تفاصيل مشروع {name}',
  'work.row.show': 'اعرض {name} في المعرض',
  'services.title.a': 'حضور رقمي لنشاطك،',
  'services.title.b': 'بالعربية والإنجليزية.',
  'about.eyebrow': 'نبذة',
  'contact.title.a': 'عندك فكرة؟',
  'contact.title.b': 'لنحوّلها معًا إلى واقع.',
  'project.back': 'كل الأعمال',
  'project.tags.label': 'الوسوم',
  'project.links.label': 'روابط المشروع',
  'footer.copyright': '© ٢٠٢٦ عبدالله الحازمي',
};

export const ui: Record<Locale, Record<UIKey, string>> = { en, ar };

/** Fills "{name}"-style placeholders in a UI string. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

/** Typed translation helper: `const t = useTranslations(locale); t('nav.work')`. */
export function useTranslations(locale: Locale) {
  return (key: UIKey): string => ui[locale][key];
}
