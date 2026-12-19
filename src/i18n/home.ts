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

export type SkillIconName =
  | 'code' | 'briefcase' | 'sparkles' | 'cap'
  | 'braces' | 'terminal' | 'database' | 'atom' | 'smartphone' | 'server' | 'peak' | 'bolt' | 'leaf' | 'model'
  | 'clipboard' | 'user' | 'flow' | 'search' | 'bars' | 'users' | 'enter' | 'coins' | 'tag' | 'trend' | 'presentation'
  | 'bot' | 'chat' | 'book' | 'check';

export interface Skill {
  icon: SkillIconName;
  name: string;
}

export interface SkillGroup {
  /** Locale-neutral key. */
  id: 'build' | 'business' | 'ai';
  icon: SkillIconName;
  title: string;
  /** At most five words; stays visible when the row is open. */
  desc: string;
  skills: readonly Skill[];
}

export interface Education {
  degree: string;
  school: string;
  when: string;
  honours: string;
  modules: string;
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
    skills: readonly SkillGroup[];
    education: Education;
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
        points: [
          'Built and launched the bilingual company website, amwajk.com, on Astro and Netlify.',
          'Fixed Google Search Console indexing errors caused by conflicting redirects and canonical tags, and added analytics.',
          'Compared Amazon.sa, Zid and Salla on fees and margins, then opened the Amazon.sa store with six products priced from break-even and margin bands.',
        ],
      },
      {
        id: 'misk',
        when: 'Jul to Aug 2026',
        title: 'Smart City Business Development Intern',
        org: 'Misk x Hyundai Motor Group · Seoul',
        points: [
          'Ten projects in market research, regulation and solution design for Saudi Arabia and the UAE, each delivered on deadline.',
          'Built a Jeddah smart mobility pilot proposal from a 50-participant survey and three stakeholder interviews.',
          'Mapped the UAE energy ecosystem, wrote a Saudi giga projects outlook, and presented the work to Misk and HMG leadership.',
        ],
      },
      {
        id: 'km',
        when: 'May to Jun 2025',
        title: 'Technical Content Translation',
        org: 'KM Factory · Jeddah',
        points: [
          'Wrote bilingual product pages and specifications for refrigerated truck bodies, cold rooms and insulated sandwich panels.',
          'Turned engineering documents into sales copy buyers can read without an engineering background.',
        ],
      },
    ],
    skills: [
      {
        id: 'build',
        icon: 'code',
        title: 'Build',
        desc: 'Web, mobile apps and data',
        skills: [
          { icon: 'braces', name: 'TypeScript' },
          { icon: 'terminal', name: 'Python' },
          { icon: 'database', name: 'SQL' },
          { icon: 'atom', name: 'React' },
          { icon: 'smartphone', name: 'React Native (Expo)' },
          { icon: 'server', name: 'Node.js' },
          { icon: 'peak', name: 'Astro' },
          { icon: 'bolt', name: 'Supabase' },
          { icon: 'leaf', name: 'MongoDB' },
          { icon: 'model', name: 'Data modelling' },
        ],
      },
      {
        id: 'business',
        icon: 'briefcase',
        title: 'Business',
        desc: 'From research to commercial case',
        skills: [
          { icon: 'clipboard', name: 'Requirements elicitation' },
          { icon: 'user', name: 'User stories & journeys' },
          { icon: 'flow', name: 'Process flows' },
          { icon: 'search', name: 'Market & regulatory research' },
          { icon: 'bars', name: 'Benchmarking' },
          { icon: 'users', name: 'Stakeholder mapping' },
          { icon: 'enter', name: 'Market entry analysis' },
          { icon: 'coins', name: 'Cash flow modelling' },
          { icon: 'tag', name: 'Pricing & margins' },
          { icon: 'trend', name: 'SEO' },
          { icon: 'presentation', name: 'Pitching' },
        ],
      },
      {
        id: 'ai',
        icon: 'sparkles',
        title: 'AI',
        desc: 'AI in research and building',
        skills: [
          { icon: 'bot', name: 'Autonomous coding agents' },
          { icon: 'chat', name: 'Prompt engineering' },
          { icon: 'book', name: 'LLM-assisted research' },
          { icon: 'check', name: 'AI use-case evaluation' },
        ],
      },
    ],
    education: {
      degree: 'BSc (Hons) Computer Science',
      school: 'Kingston University · London',
      when: 'Jul 2026',
      honours: 'First Class Honours.',
      modules: 'Modules: Digital Entrepreneurship · Advanced Data Modelling · Network Security',
    },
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
        points: [
          'بنيت موقع المؤسسة باللغتين، amwajk.com، على Astro وNetlify وأطلقته.',
          'حليت أخطاء الأرشفة في Google Search Console اللي سببها تعارض التحويلات والروابط الأساسية، وأضفت أدوات تحليل الزيارات.',
          'قارنت أمازون وزد وسلة في الرسوم والهوامش، وبعدها فتحت متجر المؤسسة على أمازون بستة منتجات سعّرتها على نقطة التعادل وهامش الربح.',
        ],
      },
      {
        id: 'misk',
        when: 'يوليو إلى أغسطس ٢٠٢٦',
        title: 'متدرب تطوير أعمال، المدن الذكية',
        org: 'مسك × مجموعة هيونداي موتور · سيول',
        points: [
          'عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول للسعودية والإمارات، سلمتها كلها في موعدها.',
          'جهزت مقترح مشروع تجريبي للتنقل الذكي في جدة، مبني على استبيان شارك فيه ٥٠ مشارك وثلاث مقابلات مع جهات معنية.',
          'رسمت خريطة قطاع الطاقة في الإمارات، وكتبت نظرة مستقبلية على المشاريع الكبرى في السعودية، وعرضت الشغل على قيادات مسك وهيونداي.',
        ],
      },
      {
        id: 'km',
        when: 'مايو إلى يونيو ٢٠٢٥',
        title: 'ترجمة المحتوى التقني',
        org: 'مصنع KM · جدة',
        points: [
          'كتبت صفحات المنتجات ومواصفاتها باللغتين لصناديق الشاحنات المبردة وغرف التبريد والألواح المعزولة.',
          'حوّلت الوثائق الهندسية لمحتوى بيع يفهمه المشتري بدون خلفية هندسية.',
        ],
      },
    ],
    // Claude's Arabic draft, logged in docs/arabic-review.md. Tool names stay Latin.
    skills: [
      {
        id: 'build',
        icon: 'code',
        title: 'البناء',
        desc: 'مواقع وتطبيقات وبيانات',
        skills: [
          { icon: 'braces', name: 'TypeScript' },
          { icon: 'terminal', name: 'Python' },
          { icon: 'database', name: 'SQL' },
          { icon: 'atom', name: 'React' },
          { icon: 'smartphone', name: 'React Native (Expo)' },
          { icon: 'server', name: 'Node.js' },
          { icon: 'peak', name: 'Astro' },
          { icon: 'bolt', name: 'Supabase' },
          { icon: 'leaf', name: 'MongoDB' },
          { icon: 'model', name: 'نمذجة البيانات' },
        ],
      },
      {
        id: 'business',
        icon: 'briefcase',
        title: 'الأعمال',
        desc: 'من البحث إلى دراسة الجدوى',
        skills: [
          { icon: 'clipboard', name: 'جمع المتطلبات' },
          { icon: 'user', name: 'قصص ورحلات المستخدم' },
          { icon: 'flow', name: 'مخططات العمليات' },
          { icon: 'search', name: 'أبحاث السوق والأنظمة' },
          { icon: 'bars', name: 'المقارنة المرجعية' },
          { icon: 'users', name: 'خرائط أصحاب المصلحة' },
          { icon: 'enter', name: 'تحليل دخول السوق' },
          { icon: 'coins', name: 'نمذجة التدفق النقدي' },
          { icon: 'tag', name: 'التسعير والهوامش' },
          { icon: 'trend', name: 'تحسين محركات البحث' },
          { icon: 'presentation', name: 'العروض التقديمية' },
        ],
      },
      {
        id: 'ai',
        icon: 'sparkles',
        title: 'الذكاء الاصطناعي',
        desc: 'في البحث والتنفيذ',
        skills: [
          { icon: 'bot', name: 'وكلاء البرمجة الذاتيين' },
          { icon: 'chat', name: 'هندسة الأوامر' },
          { icon: 'book', name: 'البحث بمساعدة النماذج اللغوية' },
          { icon: 'check', name: 'تقييم حالات استخدام الذكاء الاصطناعي' },
        ],
      },
    ],
    education: {
      degree: 'بكالوريوس علوم الحاسب (مع مرتبة الشرف)',
      school: 'جامعة كينغستون · لندن',
      when: 'يوليو ٢٠٢٦',
      honours: 'مرتبة الشرف الأولى.',
      modules: 'المواد: ريادة الأعمال الرقمية · نمذجة البيانات المتقدمة · أمن الشبكات',
    },
  },
};

export const home: Record<Locale, HomeContent> = { en, ar };
