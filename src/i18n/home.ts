import type { Locale } from './ui';

/**
 * Long-form home-page copy (the typewriter lines, the services strips and the About section).
 * Short interface strings live in ui.ts. English defines the shape; Arabic must
 * match it. Both languages are the owner's own wording from the design.
 */
export interface Job {
  /** Locale-neutral key; About.astro maps it to the company logo. */
  id: 'amwaj' | 'misk' | 'km';
  when: string;
  title: string;
  org: string;
  /** Shown when the row is expanded, one short outcome each. */
  points: readonly string[];
}

export interface Perk {
  title: string;
  text: string;
}

export interface HomeContent {
  /** Typewriter lines. The first one is also rendered into the HTML. */
  phrases: readonly string[];
  services: {
    /** The "not sure which package?" question, on its own line before the ask link */
    nudge: { title: string };
    /** Owner-authored shared scope, one tile each; confirm commitments in docs/open-questions.md. */
    inclusions: readonly Perk[];
    /** Shown in the Add-ons panel as "name: text". */
    addons: readonly { name: string; text: string }[];
    /** How a project runs, in order: one short phrase per step */
    flow: readonly string[];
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
    nudge: { title: 'Not sure which package is right for you?' },
    // TODO(owner): Confirm the shared scope and add-ons in the review log.
    inclusions: [
      { title: 'Two languages', text: 'Arabic right to left, English left to right.' },
      { title: 'Phone and desktop', text: 'Works well on both, with phones as the priority.' },
      { title: 'Free hosting', text: 'In your name. Your current domain and email stay.' },
      { title: 'Two rounds of changes', text: 'You review the site and tell me what to change, twice.' }
    ],
    addons: [
      { name: 'Care plan', text: 'Up to 4 content updates a month, plus regular checks that the site and contact form work. Cancel anytime.' },
      { name: 'Extra pages', text: 'More pages than your package includes.' },
      { name: 'More products', text: '10 more products in your store.' },
      { name: 'Google listing', text: 'Your Google business listing set up or fixed, without a package.' }
    ],
    flow: ['You email me', 'I send a written proposal with the price', 'I build the site and hand it over'],
  },
  about: {
    heading: { a: 'I build software', b: 'and shape strategy.' },
    intro:
      'I research what a business needs, make the case for it, and build it myself, in Arabic and English. First Class Computer Science graduate, Kingston University, London.',
    jobs: [
      {
        id: 'amwaj',
        when: 'Jun 2026 to now',
        title: 'Sales Representative, Digital and E-commerce',
        org: 'Amwaj Alkhaleej · Jeddah',
        points: ['Built the bilingual website, fixed its search indexing, and opened the Amazon.sa store.'],
      },
      {
        id: 'misk',
        when: 'Jul to Aug 2026',
        title: 'Smart City Business Development Intern',
        org: 'Misk x Hyundai Motor Group · Seoul',
        points: ['Ten projects in market research, regulation and solution design, each delivered on deadline and presented to Misk and HMG leadership.'],
      },
      {
        id: 'km',
        when: 'May to Jun 2025',
        title: 'Technical Content Translation',
        org: 'KM Factory · Jeddah',
        points: ['Turned engineering documents into bilingual product pages for three product lines.'],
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
    nudge: { title: 'محتار أي باقة تناسبك؟' },
    // TODO(owner): Confirm the shared scope and add-ons in the review log.
    inclusions: [
      { title: 'لغتين', text: 'العربي من اليمين لليسار، والإنجليزي من اليسار لليمين.' },
      { title: 'للجوال والكمبيوتر', text: 'يشتغل زين على الاثنين، والأولوية للجوال.' },
      { title: 'استضافة مجانية', text: 'باسمك، ودومينك وبريدك الحالي يبقون مثل ما هم.' },
      { title: 'جولتين تعديل', text: 'تراجع الموقع وتقول لي إيش أعدل، مرتين.' }
    ],
    addons: [
      { name: 'المتابعة الشهرية', text: 'حتى ٤ تحديثات للمحتوى في الشهر، وأتأكد بانتظام إن الموقع ونموذج التواصل شغالين. توقفها متى ما تبغى.' },
      { name: 'صفحات إضافية', text: 'صفحات أكثر من اللي في باقتك.' },
      { name: 'منتجات إضافية', text: '١٠ منتجات إضافية في متجرك.' },
      { name: 'ملف Google', text: 'أجهز ملف نشاطك في Google أو أصححه، بدون باقة.' }
    ],
    flow: ['ترسل لي', 'أرسل لك عرض مكتوب فيه السعر', 'أبني الموقع وأسلمك إياه'],
  },
  about: {
    heading: { a: 'أبني البرمجيات،', b: 'وأشتغل على الاستراتيجية.' },
    intro:
      'أدرس إيش يحتاج النشاط، وأبين ليش الحل يستاهل، وبعدها أنفذه بنفسي بالعربي والإنجليزي. خريج علوم الحاسب بمرتبة الشرف الأولى من جامعة كينغستون في لندن.',
    jobs: [
      {
        id: 'amwaj',
        when: 'يونيو ٢٠٢٦ حتى الآن',
        title: 'مندوب مبيعات، القنوات الرقمية والتجارة الإلكترونية',
        org: 'مؤسسة أمواج الخليج · جدة',
        points: ['بنيت الموقع باللغتين، وحليت مشاكل أرشفته في محركات البحث، وفتحت متجر المؤسسة على أمازون.'],
      },
      {
        id: 'misk',
        when: 'يوليو إلى أغسطس ٢٠٢٦',
        title: 'متدرب تطوير أعمال، المدن الذكية',
        org: 'مسك × مجموعة هيونداي موتور · سيول',
        points: ['اشتغلت على عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول. سلمتها كلها في موعدها وعرضتها على قيادات مسك وهيونداي.'],
      },
      {
        id: 'km',
        when: 'مايو إلى يونيو ٢٠٢٥',
        title: 'ترجمة المحتوى التقني',
        org: 'مصنع KM · جدة',
        points: ['حوّلت الوثائق الهندسية إلى صفحات منتجات باللغتين لثلاثة خطوط منتجات.'],
      },
    ],
  },
};

export const home: Record<Locale, HomeContent> = { en, ar };
