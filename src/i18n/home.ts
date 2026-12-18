import type { Locale } from './ui';

/**
 * Long-form home-page copy (the typewriter lines, the services strips and the About section).
 * Short interface strings live in ui.ts. English defines the shape; Arabic must
 * match it. Both languages are the owner's own wording from the design.
 */
export interface Job {
  when: string;
  title: string;
  org: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface HomeContent {
  /** Typewriter lines. The first one is also rendered into the HTML. */
  phrases: readonly string[];
  services: {
    /** The "not sure which package?" strip under the cards */
    nudge: { title: string; text: string };
    /** Owner-authored shared scope; confirm commitments in docs/open-questions.md. */
    inclusions: readonly string[];
    /** `name` is the short form shown inline; `label` + `text` is the full description in its popover. */
    addons: readonly { name: string; label?: string; text: string }[];
    /** How a project runs, in order */
    steps: readonly Step[];
  };
  about: {
    /** Heading in two tones: `a` is ink, `b` is the muted continuation. */
    heading: { a: string; b: string };
    intro: string;
    jobs: readonly Job[];
  };
}

const en: HomeContent = {
  phrases: [
    'I build websites for businesses.',
    'I build online stores that are ready to sell.',
    'I set up your site, domain and email in one go.',
    'I make websites easy to find and easy to use.',
    'I design, build and launch, start to finish.',
    'I turn research into decisions.',
    'I turn ideas into working products.',
  ],
  services: {
    nudge: {
      title: 'Not sure which fits?',
      text: 'I can look into your market and competitors first, then recommend what to build.',
    },
    // TODO(owner): Confirm the shared scope and add-ons in the review log.
    inclusions: [
      'Arabic and English, right to left',
      'Designed for phones first',
      '2 revision rounds',
      'Free hosting in your name',
      'Your current domain and email stay'
    ],
    addons: [
      {
        name: 'Care plan',
        label: 'Care plan:',
        text: 'up to 4 content updates a month, plus regular checks that the site and form work. Cancel anytime.'
      },
      {
        name: 'Extra pages',
        text: 'Extra pages, beyond what your package covers'
      },
      {
        name: 'More products',
        text: '10 more products for your store'
      },
      {
        name: 'Google listing',
        text: 'Google listing on its own, set up or fixed'
      }
    ],
    steps: [
      { title: 'First email', text: 'Tell me what you need. I reply with a few questions to check I’m the right fit.' },
      { title: 'Proposal', text: 'Scope, price and timeline in writing before any work starts.' },
      { title: 'Build and handover', text: 'Regular check-ins, then everything handed over and explained.' },
    ],
  },
  about: {
    heading: { a: 'I build software', b: 'and shape strategy.' },
    intro:
      'I research what a business needs, make the case for it, and build it myself, in Arabic and English. First Class Computer Science graduate, Kingston University, London.',
    jobs: [
      {
        when: 'Jun 2026 to now',
        title: 'Sales Representative, Digital and E-commerce',
        org: 'Amwaj Alkhaleej · Jeddah',
        text: 'Built the bilingual website, fixed its search indexing, and opened the Amazon.sa store.',
      },
      {
        when: 'Jul to Aug 2026',
        title: 'Smart City Business Development Intern',
        org: 'Misk x Hyundai Motor Group · Seoul',
        text: 'Ten projects in market research, regulation and solution design, each delivered on deadline and presented to Misk and HMG leadership.',
      },
      {
        when: 'May to Jun 2025',
        title: 'Technical Content Translation',
        org: 'KM Factory · Jeddah',
        text: 'Turned engineering documents into bilingual product pages for three product lines.',
      },
    ],
  },
};

const ar: HomeContent = {
  phrases: [
    'أبني موقع لنشاطك التجاري.',
    'أبني متاجر إلكترونية جاهزة تستقبل الطلبات.',
    'موقعك ودومينك وبريدك، أضبطها لك مرة وحدة.',
    'أخلي الناس تلقى موقعك وتستخدمه بسهولة.',
    'أصمم وأبني وأطلق، من أولها لآخرها.',
    'أدرس السوق وأقترح عليك الخطوة الجاية.',
    'أحوّل فكرتك لمنتج يشتغل.',
  ],
  services: {
    nudge: {
      title: 'محتار أي باقة تناسبك؟',
      text: 'أقدر أدرس سوقك ومنافسيك أول، وبعدها أقترح عليك إيش نبني.',
    },
    // TODO(owner): Confirm the shared scope and add-ons in the review log.
    inclusions: [
      'عربي وإنجليزي، من اليمين لليسار',
      'تصميم للجوال أولًا',
      'جولتين تعديل',
      'استضافة مجانية باسمك',
      'دومينك وبريدك الحالي يبقون مثل ما هم'
    ],
    addons: [
      {
        name: 'المتابعة الشهرية',
        label: 'باقة المتابعة الشهرية:',
        text: 'حتى ٤ تحديثات للمحتوى في الشهر، وأتأكد إن الموقع والنموذج شغالين. توقفها متى ما تبغى.'
      },
      {
        name: 'صفحات إضافية',
        text: 'صفحات إضافية فوق اللي في باقتك'
      },
      {
        name: 'منتجات إضافية',
        text: '١٠ منتجات إضافية لمتجرك'
      },
      {
        name: 'ملف Google',
        text: 'ملف Google لحاله، أجهزه أو أصححه'
      }
    ],
    steps: [
      { title: 'أول رسالة', text: 'قل لي إيش تحتاج. أرد عليك بكم سؤال عشان نتأكد إني الشخص المناسب.' },
      { title: 'العرض', text: 'قبل ما نبدأ، يوصلك نطاق العمل والسعر والمدة كتابة.' },
      { title: 'التنفيذ والتسليم', text: 'نتابع مع بعض بانتظام، وبالأخير أسلمك كل شيء وأشرحه لك.' },
    ],
  },
  about: {
    heading: { a: 'أبني البرمجيات،', b: 'وأشتغل على الاستراتيجية.' },
    intro:
      'أدرس إيش يحتاج النشاط، وأبين ليش الحل يستاهل، وبعدها أنفذه بنفسي بالعربي والإنجليزي. خريج علوم الحاسب بمرتبة الشرف الأولى من جامعة كينغستون في لندن.',
    jobs: [
      {
        when: 'يونيو ٢٠٢٦ حتى الآن',
        title: 'مندوب مبيعات، القنوات الرقمية والتجارة الإلكترونية',
        org: 'مؤسسة أمواج الخليج · جدة',
        text: 'بنيت الموقع باللغتين، وحليت مشاكل أرشفته في محركات البحث، وفتحت متجر المؤسسة على أمازون.',
      },
      {
        when: 'يوليو إلى أغسطس ٢٠٢٦',
        title: 'متدرب تطوير أعمال، المدن الذكية',
        org: 'مسك × مجموعة هيونداي موتور · سيول',
        text: 'اشتغلت على عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول. سلمتها كلها في موعدها وعرضتها على قيادات مسك وهيونداي.',
      },
      {
        when: 'مايو إلى يونيو ٢٠٢٥',
        title: 'ترجمة المحتوى التقني',
        org: 'مصنع KM · جدة',
        text: 'حوّلت الوثائق الهندسية إلى صفحات منتجات باللغتين لثلاثة خطوط منتجات.',
      },
    ],
  },
};

export const home: Record<Locale, HomeContent> = { en, ar };
