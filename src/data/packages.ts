/** Owner-authored package copy from the Services prototype (15 December 2026).
 * Shared inclusions/add-ons live in home.ts. No prices are displayed.
 * TODO(owner): Confirm the commitments recorded in docs/open-questions.md.
 */
export type PackageId = 'starter' | 'standard' | 'store';

export interface PackageCopy {
  tier: string;
  name: string;
  forWhom: string;
  features: readonly string[];
  terms: { turnaround: string; support: string };
  /** The bold label lives in ui.ts. */
  notIncluded: string;
}

export interface ServicePackage {
  id: PackageId;
  /** Stable submission values shared by both languages and the Netlify copy. */
  formValue: 'Starter' | 'Standard' | 'Store';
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
      forWhom: 'A one-page site in Arabic and English that gets people calling, messaging or visiting.',
      features: [
        'Up to 6 sections, with short copy written for you',
        'WhatsApp, call and map buttons, plus a contact form',
        'Google listing checked and fixed',
        'Domain connected and Google Search Console set up'
      ],
      terms: {
        turnaround: '5 work days after materials arrive',
        support: '7 days support'
      },
      notIncluded: 'Logo, photography, booking system, ads.'
    },
    ar: {
      tier: 'أساسية',
      name: 'حضور رقمي',
      forWhom: 'صفحة وحدة بالعربي والإنجليزي، تخلي الناس يتصلون فيك أو يراسلونك أو يزورونك.',
      features: [
        'حتى ٦ أقسام، ونصوص قصيرة أكتبها لك',
        'أزرار واتساب والاتصال والخريطة، مع نموذج تواصل',
        'مراجعة ملف نشاطك على Google وتصحيحه',
        'ربط الدومين وإعداد Google Search Console'
      ],
      terms: {
        turnaround: '٥ أيام عمل بعد استلام المواد',
        support: 'دعم لمدة ٧ أيام'
      },
      notIncluded: 'الشعار، والتصوير، ونظام الحجوزات، والإعلانات.'
    }
  },
  {
    id: 'standard',
    formValue: 'Standard',
    en: {
      tier: 'Standard',
      name: 'Business site',
      forWhom: 'Up to 5 pages that show what you offer and who is behind it, with a business email to match.',
      features: [
        'Everything in Online presence',
        'Pages such as home, services, team, gallery and contact',
        'A form for bookings or consultations, or a link to your booking tool',
        'Business email, up to 3 mailboxes',
        'Full Google listing tidy-up: hours, services, photos',
        'Free text and photo edits for 30 days'
      ],
      terms: {
        turnaround: '10 work days after materials arrive',
        support: '14 days support'
      },
      notIncluded: 'Online payments, logins, blog writing.'
    },
    ar: {
      tier: 'متكاملة',
      name: 'موقع تعريفي',
      forWhom: 'حتى ٥ صفحات توضح إيش تقدم ومين وراه، ومعها بريد رسمي باسم نشاطك.',
      features: [
        'كل اللي في باقة الحضور الرقمي',
        'صفحات مثل: الرئيسية، والخدمات، والفريق، والمعرض، وتواصل معنا',
        'نموذج لطلب الحجز أو الاستشارة، أو رابط لأداة الحجز اللي تستخدمها',
        'بريد إلكتروني رسمي، حتى ٣ حسابات',
        'ترتيب كامل لملف نشاطك على Google: أوقات العمل، والخدمات، والصور',
        'تعديلات مجانية على النصوص والصور لمدة ٣٠ يومًا'
      ],
      terms: {
        turnaround: '١٠ أيام عمل بعد استلام المواد',
        support: 'دعم لمدة ١٤ يومًا'
      },
      notIncluded: 'الدفع الإلكتروني، وتسجيل الدخول، وكتابة المدونة.'
    }
  },
  {
    id: 'store',
    formValue: 'Store',
    en: {
      tier: 'Store',
      name: 'Online store',
      forWhom: 'Your products on Salla, ready to take orders and payments in both languages.',
      features: [
        'Built in your own Salla account, with a theme styled to your brand',
        '20 products, with categories and titles in both languages',
        '3 banners, policy pages and a WhatsApp button',
        'Payment and shipping set up, with step-by-step help through Salla and Business Platform verification'
      ],
      terms: {
        turnaround: '5 work days after materials arrive',
        support: '7 days support'
      },
      notIncluded: 'Salla plan, domain, card fees, product photos.'
    },
    ar: {
      tier: 'متجر',
      name: 'متجر إلكتروني',
      forWhom: 'منتجاتك على سلة، جاهزة تستقبل الطلبات والمدفوعات باللغتين.',
      features: [
        'بناء المتجر على حسابك في سلة، بقالب أضبطه على هوية علامتك',
        '٢٠ منتجًا مع التصنيفات والعناوين باللغتين',
        '٣ بنرات، وصفحات السياسات، وزر واتساب',
        'إعداد الدفع والشحن، وأساعدك خطوة بخطوة في التوثيق على سلة ومنصة الأعمال'
      ],
      terms: {
        turnaround: '٥ أيام عمل بعد استلام المواد',
        support: 'دعم لمدة ٧ أيام'
      },
      notIncluded: 'اشتراك سلة، والدومين، ورسوم الدفع، وتصوير المنتجات.'
    }
  }
];

/** Stable value for the contact form and the Services nudge. */
export const notSureFormValue = 'Not sure';
