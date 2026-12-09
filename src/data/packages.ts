import type { Locale } from '../i18n/ui';

/**
 * The three service packages, in display order. This is the ONE place package
 * content lives; the services section and the contact form's package list both
 * read from it. Both languages are the owner's own wording from the design.
 *
 * PRICES: not shown anywhere right now. To show a price later, set `price` on a
 * package; the services section renders it only when it is set. Nothing sets it.
 */
export type PackageId = 'starter' | 'standard' | 'store';

export interface PackageCopy {
  /** Short label above the name, e.g. "Starter" */
  tier: string;
  name: string;
  /** "For ..." line */
  forWhom: string;
  features: readonly string[];
  /** The two mono lines under the features, verbatim */
  terms: {
    turnaround: string;
    revisionsAndSupport: string;
  };
  /** What is left out. The bold "Not included:" label lives in ui.ts. */
  notIncluded: string;
}

export interface ServicePackage {
  id: PackageId;
  /** The value submitted by the contact form. English in both languages so submissions are uniform. */
  formValue: string;
  /** The dark, highlighted card */
  highlight?: boolean;
  /** Optional price per language, e.g. { en: 'SAR 1,500', ar: '١٬٥٠٠ ر.س' }. Unset on purpose. */
  price?: Record<Locale, string>;
  en: PackageCopy;
  ar: PackageCopy;
}

export const packages: readonly ServicePackage[] = [
  {
    id: 'starter',
    formValue: 'Starter',
    en: {
      tier: 'Starter',
      name: 'Online presence',
      forWhom: 'For shops, coaches and salons with no site yet.',
      features: [
        '1 page in Arabic and English, up to 6 sections',
        'WhatsApp, call and map buttons, plus a contact form',
        'Short copy written for you, in both languages',
        'Google listing checked and fixed',
        'Domain connected, free hosting in your name',
        'Google Search Console set up',
      ],
      terms: {
        turnaround: '5 work days after materials arrive',
        revisionsAndSupport: '2 revision rounds, 7 days support',
      },
      notIncluded: 'Logo, photography, booking system, ads.',
    },
    ar: {
      tier: 'أساسية',
      name: 'حضور رقمي',
      forWhom: 'للمحلات والمدربين والصالونات التي لا تملك موقعًا بعد.',
      features: [
        'صفحة واحدة بالعربية والإنجليزية، حتى ٦ أقسام',
        'أزرار واتساب والاتصال والموقع، مع نموذج تواصل',
        'كتابة نصوص مختصرة لموقعك باللغتين',
        'مراجعة ملف نشاطك على Google وتصحيحه',
        'ربط النطاق، واستضافة مجانية باسمك',
        'إعداد Google Search Console',
      ],
      terms: {
        turnaround: '٥ أيام عمل بعد استلام المحتوى',
        revisionsAndSupport: 'جولتا تعديل، ودعم لمدة ٧ أيام',
      },
      notIncluded: 'الشعار، والتصوير، ونظام الحجوزات، والإعلانات.',
    },
  },
  {
    id: 'standard',
    formValue: 'Standard',
    highlight: true,
    en: {
      tier: 'Standard',
      name: 'Business site',
      forWhom: 'For businesses ready to look established.',
      features: [
        'Everything in Online presence',
        'Up to 5 pages: home, about, services, gallery, contact',
        'Business email, up to 3 mailboxes',
        'Link to your booking tool, if you use one',
        'Full Google listing tidy-up: hours, services, photos',
        'Free text and photo edits for 30 days',
      ],
      terms: {
        turnaround: '10 work days after materials arrive',
        revisionsAndSupport: '2 revision rounds, 14 days support',
      },
      notIncluded: 'Online payments, logins, blog writing.',
    },
    ar: {
      tier: 'متكاملة',
      name: 'موقع تعريفي',
      forWhom: 'للأنشطة الجاهزة لتظهر بصورة احترافية.',
      features: [
        'كل ما في باقة الحضور الرقمي',
        'حتى ٥ صفحات: الرئيسية، من نحن، الخدمات، المعرض، تواصل معنا',
        'بريد إلكتروني رسمي، حتى ٣ حسابات',
        'ربط أداة الحجز التي تستخدمها، إن وُجدت',
        'ترتيب كامل لملف نشاطك على Google: أوقات العمل، والخدمات، والصور',
        'تعديلات مجانية على النصوص والصور لمدة ٣٠ يومًا',
      ],
      terms: {
        turnaround: '١٠ أيام عمل بعد استلام المحتوى',
        revisionsAndSupport: 'جولتا تعديل، ودعم لمدة ١٤ يومًا',
      },
      notIncluded: 'الدفع الإلكتروني، وتسجيل الدخول، وكتابة المدونة.',
    },
  },
  {
    id: 'store',
    formValue: 'Store',
    en: {
      tier: 'Store',
      name: 'Online store',
      forWhom: 'For sellers with products and documents ready.',
      features: [
        'Store built in your own Salla account',
        'Free theme styled to your brand',
        '20 products, with categories and titles in both languages',
        '3 banners, policy pages and a WhatsApp button',
        'Payment and shipping methods set up',
        'Step-by-step help with Salla and Business Platform verification',
      ],
      terms: {
        turnaround: '5 work days after materials arrive',
        revisionsAndSupport: '2 revision rounds, 7 days support',
      },
      notIncluded: 'Salla plan, domain, card fees, product photos. Google listing, since online-only sellers aren’t eligible.',
    },
    ar: {
      tier: 'متجر',
      name: 'متجر إلكتروني',
      forWhom: 'للبائعين الجاهزين بمنتجاتهم ووثائقهم.',
      features: [
        'بناء المتجر على حسابك الخاص في سلة',
        'قالب مجاني بهوية علامتك',
        '٢٠ منتجًا مع التصنيفات والعناوين باللغتين',
        '٣ بنرات، وصفحات السياسات، وزر واتساب',
        'إعداد طرق الدفع والشحن',
        'مساعدة خطوة بخطوة في توثيق سلة ومنصة الأعمال',
      ],
      terms: {
        turnaround: '٥ أيام عمل بعد استلام المحتوى',
        revisionsAndSupport: 'جولتا تعديل، ودعم لمدة ٧ أيام',
      },
      notIncluded: 'اشتراك سلة، والنطاق، ورسوم الدفع، وتصوير المنتجات. وملف Google، لأن المتاجر الإلكترونية فقط غير مؤهلة له.',
    },
  },
];

/** Submitted when the visitor picks "not sure" in the contact form's package list. */
export const notSureFormValue = 'Not sure';
