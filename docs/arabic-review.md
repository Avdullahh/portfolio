# Arabic strings to review

Copy that comes from your design export is not listed here. These strings were
written or adapted by Claude and need a native check.

| Key | Arabic | Why unsure |
|---|---|---|
| `meta.home.title` | عبدالله الحازمي \| مواقع وتطبيقات واستراتيجية للأعمال | New: the design only had an English `<title>`. |
| `meta.home.description` | أبني مواقع ومتاجر إلكترونية وتطبيقات للأعمال في السعودية، وأقدّم عملاً استراتيجياً مستقلاً. | New meta description. Check tone and the claim "في السعودية". |
| `a11y.skip` | تخطَّ إلى المحتوى | New: screen-reader skip link. |
| `project.tags.label` | الوسوم | New: screen-reader label for a project's tag list. |
| `project.links.label` | روابط المشروع | New: screen-reader label for a project's external links. |
| `services.pick` | اختر باقة {tier} | New: link on each package card (e.g. "اختر باقة أساسية"). Check that "باقة" before the tier names (أساسية، متكاملة، متجر) reads naturally. |
| `contact.form.hint` | كل الحقول مطلوبة عدا الباقة. | New: note above the form. |
| `contact.name` | اسمك | New field label. |
| `contact.business` | نوع النشاط | New field label ("type of business"). Check "نشاط" vs "عمل". |
| `contact.business.placeholder` | مثال: مقهى، صالون، عيادة | New example text. |
| `contact.package` | الباقة التي تهمك | New field label ("package of interest"). |
| `contact.optional` | (اختياري) | New. |
| `contact.package.none` | اختر باقة | New: first option in the package list. |
| `contact.package.unsure` | لم أحدد بعد | New: option for "not sure yet"; chosen to be gender-neutral. |
| `contact.honeypot` | اترك هذا الحقل فارغًا | New: hidden anti-spam field label (never seen by visitors). |
| `contact.err.name` | أدخل اسمك من فضلك. | New error message. |
| `contact.err.business` | أخبرني بنوع نشاطك. | New error message. |
| `thanks.home` | العودة إلى الرئيسية | New: link back from the thank-you page. |
| `contact.err.summary.one` | يوجد حقل واحد يحتاج إلى مراجعتك. | New: screen-reader live announcement after a failed submit (singular). |
| `contact.err.summary.two` | يوجد حقلان يحتاجان إلى مراجعتك. | New: same announcement, dual form (حقلان / يحتاجان). |
| `contact.err.summary.many` | يوجد {n} حقول تحتاج إلى مراجعتك. | New: same announcement for 3 or 4 fields (the form has at most 4 required fields, so the 3-10 plural rule is always correct; `{n}` is replaced in the browser). |
| `fixes.before` | قبل: | New: screen-reader-only word read before the struck-through chips of the cleaning table (the strike-through is only visual). |
| `fixes.after` | بعد: | New: same, read before the cleaned value. |
| `matrix.corner` | المعايير | New: screen-reader-only name of the empty top-left cell of the scored table (the column of row labels, "Criteria"). Chosen over "القيود" as the more common business word. |
| `banner.suggestAr.label` | اقتراح اللغة | New: accessible name of the language banner shown on English pages. |
| `banner.suggestAr.message` | الموقع متاح أيضًا باللغة العربية. | New: banner sentence ("This site is also available in Arabic"). |
| `banner.suggestAr.go` | عرض الموقع بالعربية | New: button, "View this site in Arabic" (mirrors the English "View this site in English"). |
| `banner.suggestAr.stay` | المتابعة بالإنجليزية | New: "Stay in English". Chose "المتابعة" (continue) over "البقاء" (stay) as the more natural button wording; check. |
| `banner.suggestAr.dismiss` | إغلاق | New: accessible name of the banner's close (X) button. |
| `meta.og.imageAlt` | عبدالله الحازمي، مواقع وتطبيقات واستراتيجية، بجانب نجمة رباعية | New: alt text of the default sharing image (the image itself shows the Latin name, a four-point star and the English line). Check that it reads naturally. |
| `lang.switch.short` + `lang.switch.label` (English page) | عربي، التبديل إلى العربية | Step 11: the language link's screen-reader name is now the visible word plus the existing label, so voice-control users can say what they see (WCAG 2.5.3). The wording is unchanged; only the Arabic comma joining them is new. |

## Soft Saudi rewrite (2026-12-10), waiting for your review

Reviewed in three rounds between Claude and Codex (gpt-6-astra). 91 lines changed.
The earlier table above is left as it was; where a key appears below, the "After" column is the current text.

Voice used: conversational Saudi on the home page, services, contact, Amwaj and MindVault; restrained
interface Arabic for labels and alt text; mostly standard Arabic in the cryptography, data and strategy
studies. "Old text from design" means it came from your design export.

### Check these first: what is claimed changed, not only the tone

| Where | Before | After | Old text from | Why |
|---|---|---|---|---|
| Flight punctuality: `finding 3 title` | شركات الطيران المجدولة تتصدر زاوية السرعة والموثوقية. | شركات الطيران المجدولة تتصدر في قلة التأخير وثبات الأداء. | design | The old "corner of speed and reliability" read as flying speed. |
| Flight punctuality: `finding 3 bullet 1` | رحلات الطيران المستأجر أكثر تذبذبًا، وهذا من طبيعة عملها. | شركات الطيران المستأجر أكثر تأخيرًا وتذبذبًا، بحكم طبيعة عملها. | design | Restores "higher" delays from the English. |
| Jeddah last mile: `shuttle body` | احجز رحلتك، فيُجمع الركاب المتجهون إلى الوجهة نفسها، وتصلك المركبة إلى مكانك. | احجز رحلتك، فتصلك المركبة إلى مكانك وتجمع معك المتجهين في الاتجاه نفسه. | design | "same way", not "same destination". |
| MindVault: `Projects tab` | يحوّل هدف المشروع إلى خطة مهام تنجزها خطوة بخطوة. | يحوّل هدف المشروع لخطة مهام، وتعلّم على كل مهمة إذا خلصتها. | design | Ticking tasks off, as the English does. |
| Post-quantum: `finding 1 title` | الشبكة تحدد السرعة، لا الرياضيات | تأخير الشبكة هو العامل الأكبر في زمن المصافحة | design | Literal "not the maths" before. |
| Post-quantum: `finding 2 title` | يرسل DH-2048 بيانات أكثر بـ١٤ ضعفًا من X25519 | يرسل DH-2048 بيانات تعادل ١٤ ضعف ما يرسله X25519 | design | "أكثر بـ١٤ ضعف" could be read as 15 times. |
| Service packages: `starter feature 2` | أزرار واتساب والاتصال والموقع، مع نموذج تواصل | أزرار واتساب والاتصال والخريطة، مع نموذج تواصل | design | "الموقع" read as "website"; the English says map. |
| Service packages: `standard feature 4` | ربط أداة الحجز التي تستخدمها، إن وُجدت | رابط لأداة الحجز اللي تستخدمها، إذا عندك | design | A link, as the English does, not an integration. |
| Home page: `typewriter 2` | أبني متاجر إلكترونية جاهزة للبيع. | أبني متاجر إلكترونية جاهزة تستقبل الطلبات. | design | "جاهزة للبيع" reads as "stores for sale". |
| Home page: `typewriter 4` | أجعل موقعك سهل الوصول وسهل الاستخدام. | أخلي الناس تلقى موقعك وتستخدمه بسهولة. | design | Says "easy to find", as the English does. |
| Home page: `services nudge` | أدرس سوقك ومنافسيك أولًا، ثم أقترح عليك الأنسب. | أقدر أدرس سوقك ومنافسيك أول، وبعدها أقترح عليك إيش نبني. | design | Now says "can" and "what to build", as the English does. |
| Home page: `step 3` | متابعة مستمرة، ثم أسلّمك كل شيء مع الشرح. | نتابع مع بعض بانتظام، وبالأخير أسلمك كل شيء وأشرحه لك. | design | "regular" follow-ups instead of "continuous". |
| Home page: `about heading` | أبني الحلول التقنية / وأرسم استراتيجيتها. | أبني البرمجيات، / وأشتغل على الاستراتيجية. | design | "software", as the English does. Strategy is no longer tied only to the software. |
| Home page: `about intro` | أفهم ما يحتاجه النشاط، وأثبت جدواه، ثم أنفّذه بنفسي، بالعربية والإنجليزية. خريج علوم الحاسب بمرتبة الشرف الأولى من جامعة كينغستون في لندن. | أدرس إيش يحتاج النشاط، وأبين ليش الحل يستاهل، وبعدها أنفذه بنفسي بالعربي والإنجليزي. خريج علوم الحاسب بمرتبة الشرف الأولى من جامعة كينغستون في لندن. | design | "make the case" replaces "prove its feasibility". Degree sentence unchanged. |

### Tone, grammar and clarity

| Where | Before | After | Old text from | Why |
|---|---|---|---|---|
| Amwaj: `summary` | موقع ثنائي اللغة، ونطاق وبريد مؤمّنان، ومتجر على أمازون لمؤسسة عائلية للأدوات الصحية في جدة. | بنيت موقع باللغتين لمؤسسة عائلية للأدوات الصحية في جدة، وأمّنت النطاق والبريد، وجهزت لها متجر على أمازون. | design | First person. |
| Amwaj: `tagline` | متجرٌ انتقل إلى الإنترنت. | متجر صار على الإنترنت. | design | Less literary. |
| Amwaj: `section title` | ما أنجزته | اللي سويته | design | Saudi voice. |
| Amwaj: `website card` | مبني بـ Astro وTailwind على Netlify. العربية أولًا من اليمين لليسار، ثم الإنجليزية. مصمم للجوال أولًا. | بنيته بـ Astro وTailwind على Netlify. العربية هي الأساس من اليمين لليسار، ومعها الإنجليزية. والتصميم للجوال أولًا. | design | First person. |
| Amwaj: `domain card` | إدارة DNS عبر Cloudflare، وبريد Microsoft 365 على نطاق المؤسسة. | ضبطت DNS عبر Cloudflare، وجهزت بريد Microsoft 365 على نطاق المؤسسة. | design | Verbs instead of a noun list. |
| Amwaj: `Amazon card` | إنشاء حساب البائع، وإدراج المنتجات، وتخزينها في مستودعات أمازون. | فتحت حساب البائع، وأضفت المنتجات، وخزنتها في مستودعات أمازون. | design | Verbs instead of a noun list. |
| Amwaj: `security lead` | خمس طبقات حماية من انتحال الهوية والاستيلاء على الحسابات، مع التحقق من سلامة SPF وDKIM وDMARC. | خمس طبقات حماية من انتحال الهوية والاستيلاء على الحسابات. وتأكدت من سلامة SPF وDKIM وDMARC. | design | Split a long sentence. |
| Amwaj: `stat 1` | لغتان: العربية أولًا، ثم الإنجليزية | لغتان: العربية هي الأساس، ومعها الإنجليزية | design | Matches the card. |
| Amwaj: `stat 2` | تصنيفات للمنتجات، مبنية على كتالوجات الموردين | تصنيفات للمنتجات رتبتها حسب كتالوجات الموردين | design | First person. |
| Flight punctuality: `summary` | ٣٦ ملف CSV غير مرتب، تحوّلت إلى مستودع بيانات على Oracle وأربع لوحات تحليلية في Tableau. | حوّلت ٣٦ ملفًا غير مرتب بصيغة CSV إلى مستودع بيانات على Oracle وأربع لوحات تحليلية في Tableau. | design | First person. |
| Flight punctuality: `stat 1` | ملفًا شهريًا غير مرتب، نظّفتها في مجموعة بيانات واحدة | ملفًا شهريًا غير مرتب، نظفتها وجمعتها في مجموعة بيانات واحدة | design | Calque before. |
| Flight punctuality: `cleaning lead` | قبل أي نمذجة، عالجت ستة أنواع من الفوضى في Tableau Prep. | قبل النمذجة، عالجت ستة أنواع من مشكلات البيانات في Tableau Prep. | design | Plainer. |
| Flight punctuality: `model lead` | مخطط نجمي: جدول لحقائق الرحلات في المنتصف، وحوله الأبعاد التي تُحلَّل بها. | مخطط نجمي: جدول لحقائق الرحلات في المنتصف، تحيط به الأبعاد المستخدمة في التحليل. | design | Clearer, no heavy vowel marks. |
| Flight punctuality: `fact table note` | صف لكل شركة، وزوج مطارات، ونوع رحلة، وشهر. | صف واحد لكل شركة وزوج مطارات ونوع رحلة في كل شهر. | design | Could read as one row per category. |
| Flight punctuality: `dim_airline note` | الاسم فريد، فلا تنقسم أي شركة إلى سجلين. | اسم كل شركة فريد، حتى لا تظهر الشركة نفسها في سجلين. | design | Records split, not companies. |
| Flight punctuality: `loading problem` | نفدت مساحة بيئة العمل في منتصف التحميل، فقسّمته إلى دفعة لكل سنة، وأفرغت كل سنة مكتملة من الجدول المرحلي لتوفير المساحة. | نفدت مساحة بيئة العمل في منتصف التحميل. قسمته إلى دفعة لكل سنة، وحذفت بيانات كل سنة من الجدول المرحلي بعد اكتمال تحميلها لتوفير المساحة. | design | Breaks a comma chain. |
| Flight punctuality: `row count label` | صف في جدول الحقائق، مطابق للمصدر تمامًا | صفًا في جدول الحقائق، مطابق للمصدر تمامًا | design | Grammar. |
| Flight punctuality: `dashboards lead` | أربع لوحات في Tableau، كل منها لمدير يطرح سؤالًا واحدًا. | أربع لوحات في Tableau، كل لوحة لمدير عنده سؤال واحد. | design | Natural. |
| Flight punctuality: `finding 1 title` | كينيا بمتوسط تأخير ٣٤ دقيقة، أكثر من ضعف الرحلات الداخلية في بريطانيا (١٥٫٢ دقيقة). | متوسط التأخير في رحلات كينيا ٣٤ دقيقة، أكثر من ضعف متوسط الرحلات الداخلية في بريطانيا (١٥٫٢ دقيقة). | design | Compares average with average. |
| Flight punctuality: `finding 2 bullet 1` | تبلغ الذروة في يوليو كل عام، لكنها أقل في كل مرة: ٢٨ ثم ٢٧ ثم ٢٢ دقيقة. | يبلغ التأخير ذروته في يوليو كل عام، وتنخفض هذه الذروة من عام لآخر: ٢٨ ثم ٢٧ ثم ٢٢ دقيقة. | design | Says what peaks. |
| Flight punctuality: `finding 2 bullet 2` | الحركة لا تفسر ذلك: بقيت رحلات يوليو قرابة ١٨٠ ألفًا بينما انخفضت الذروة. | عدد الرحلات لا يفسر هذا الانخفاض: بقيت رحلات يوليو قرابة ١٨٠ ألفًا بينما انخفضت الذروة. | design | Clearer. |
| Flight punctuality: `finding 3 bullet 2` | شركة طيران مستأجر كبيرة بمتوسط تأخير ٢٩ دقيقة وتذبذب منخفض: متأخرة، لكن يمكن توقعها. | إحدى شركات الطيران المستأجر الكبيرة متوسط تأخيرها ٢٩ دقيقة مع تذبذب منخفض: تتأخر، لكن تأخيرها يمكن توقعه. | design | Says what is predictable. |
| Flight punctuality: `method tag` | متوسطات مرجّحة بالحجم | متوسطات مرجّحة بعدد الرحلات | design | "الحجم" was ambiguous. |
| Jeddah last mile: `summary` | مقترح تجريبي للتنقل الذكي في جدة، مبني على استبيان شمل ٥٠ ساكنًا وثلاث مقابلات مع الجهات المعنية. | اقترحت مشروعًا تجريبيًا للتنقل الذكي في جدة، واعتمدت فيه على استبيان شمل ٥٠ ساكنًا وثلاث مقابلات مع الجهات المعنية. | design | First person. |
| Jeddah last mile: `problem step` | جميع المشاركين الخمسين يتنقلون بالسيارة، و٣٤ منهم يريدون الاعتماد عليها أقل. ولا يوجد في جدة اليوم ما يلبي الاحتياجات التي ذكروها. | جميع المشاركين الخمسين يتنقلون بالسيارة، و٣٤ منهم يريدون تقليل اعتمادهم عليها. ولا يوجد في جدة اليوم ما يلبي الاحتياجات التي ذكروها. | design | English word order before. |
| Jeddah last mile: `shuttle bullet 2` | بيانات رحلات تدعم قرارات النقل الأوسع | بيانات الرحلات تدعم قرارات النقل على نطاق أوسع | design | Awkward adjective order before. |
| Jeddah last mile: `why-both callout` | لو اكتفينا بحل السيارات، سيظل من لا يملك سيارة يمشي إلى المحطات. ولو اكتفينا بالنقل الجماعي، سيظل السائقون بلا مواقف. | لو اكتفينا بحل مواقف السيارات، سيظل من لا يملك سيارة يمشي إلى المحطات. ولو اكتفينا بالنقل الجماعي، سيظل السائقون بلا مواقف. | design | Clearer. |
| Jeddah last mile: `slide 1 title and caption` | المدينة في حركتها / استبياني لخمسين ساكنًا: جميعهم يتنقلون بالسيارة، و٣٤ منهم يريدون الاعتماد عليها أقل. | حركة المدينة / استبياني لخمسين ساكنًا: جميعهم يتنقلون بالسيارة، و٣٤ منهم يريدون تقليل اعتمادهم عليها. | design | Literal heading before. English word order before. |
| Jeddah last mile: `slide 2 caption` | تُظهر بيانات المناخ ١٬٠٨٠ ساعة سنويًا عند مستوى حرارة خطر، ولهذا فالظل ضرورة. | تشير بيانات المناخ إلى ١٬٠٨٠ ساعة سنويًا تصل فيها الحرارة إلى مستوى خطر. لذلك الظل ضرورة. | design | Clearer. |
| Jeddah last mile: `closing note` | ومن أعمالي الأخرى في البرنامج: خريطة لمنظومة الطاقة في الإمارات لدعم دخول السوق، ودراسة تنظيمات روبوتات صف السيارات في السعودية والإمارات. وسلّمت المشاريع العشرة جميعها في مواعيدها. | واشتغلت في البرنامج أيضًا على خريطة لمنظومة الطاقة في الإمارات لدعم دخول السوق، ودراسة تنظيمات روبوتات صف السيارات في السعودية والإمارات. وسلمت مشاريع البرنامج العشرة كلها في مواعيدها. | design | First person. Spoken form. |
| MindVault: `summary` | تطبيق آيباد متكامل يربط أفكارك وأهدافك ومشاريعك، مع ذكاء اصطناعي يقترح خطوتك التالية. متاح على App Store. | تطبيق آيباد متكامل يربط أفكارك وأهدافك ومشاريعك، وفيه ذكاء اصطناعي يقترح عليك خطوتك الجاية. موجود على App Store. | design | Saudi voice. |
| MindVault: `tagline` | تطبيق يحوّل الأفكار إلى خطط. | تطبيق تصير فيه الأفكار خطط. | design | Saudi voice. |
| MindVault: `section title and lead` | ما بنيته / قارنت الأدوات المتاحة فلم أجد أداة تجمع الأفكار والأهداف والمشاريع مع مساعدة الذكاء الاصطناعي في مكان واحد، فبنيتها. | اللي بنيته / قارنت الأدوات المتاحة، وما لقيت أداة تجمع الأفكار والأهداف والمشاريع مع مساعدة الذكاء الاصطناعي في مكان واحد. فبنيتها. | design | Saudi voice. |
| MindVault: `Home tab` | يقرأ أفكارك وأهدافك ومشاريعك، ثم يختار لك خطوة واحدة تستحق التنفيذ اليوم، مع السبب. | يقرأ أفكارك وأهدافك ومشاريعك، ويختار لك خطوة وحدة تستاهل التنفيذ اليوم، ويقول لك ليش. | design | Saudi voice. |
| MindVault: `Ideas tab` | التقاط الأفكار / دوّن الفكرة بسرعة، وابحث عنها متى احتجتها. | تدوين الأفكار / دوّن فكرتك بسرعة، وابحث عنها وقت ما تحتاجها. | design | "التقاط" was a calque of "capture". Saudi voice. |
| MindVault: `Map tab` | تُظهر كيف ترتبط أفكارك ومشاريعك وأهدافك ببعضها. | توضح لك كيف أفكارك ومشاريعك وأهدافك مرتبطة ببعض. | design | Saudi voice. |
| MindVault: `result callout` | متاح على App Store. بنيته وحدي، من تصميم قاعدة البيانات حتى الإطلاق. | متاح على App Store. بنيته لحالي، من تصميم قاعدة البيانات إلى الإطلاق. | design | Saudi voice. |
| Post-quantum: `summary` | خطة لتبادل مفاتيح آمن من الحوسبة الكمية لرابط جهة حكومية، مدعومة بمحاكاة كتبتها بلغة Python. | خطة لتبادل مفاتيح يصمد أمام الحوسبة الكمية على خط اتصال لجهة حكومية، ومعها محاكاة كتبتها بلغة Python. | design | Untangles nested phrases. |
| Post-quantum: `requirement` | سرية لمدة ٥٠ عامًا، آمنة أمام الحواسيب الكمية | الحفاظ على السرية لمدة ٥٠ عامًا، حتى أمام الحواسيب الكمية | design | Clearer. |
| Post-quantum: `options title` | ثلاثة خيارات في الميزان | تقييم الخيارات الثلاثة | design | Drops a stock metaphor. |
| Post-quantum: `matrix security C` | نقاط الترحيل تكسر الحماية من طرف لطرف | نقاط الترحيل تقطع سلسلة الحماية من طرف لطرف | design | Clearer. |
| Service packages: `starter for-whom` | للمحلات والمدربين والصالونات التي لا تملك موقعًا بعد. | للمحلات والمدربين والصالونات اللي ما عندهم موقع إلى الآن. | design | Saudi voice. |
| Service packages: `starter feature 1` | صفحة واحدة بالعربية والإنجليزية، حتى ٦ أقسام | صفحة وحدة بالعربي والإنجليزي، حتى ٦ أقسام | design | Spoken form. |
| Service packages: `starter feature 3` | كتابة نصوص مختصرة لموقعك باللغتين | نصوص قصيرة أكتبها لك باللغتين | design | Personal. |
| Service packages: `standard for-whom` | للأنشطة الجاهزة لتظهر بصورة احترافية. | للأنشطة اللي جاهزة تظهر بصورة احترافية. | design | Saudi voice. |
| Service packages: `standard feature 1` | كل ما في باقة الحضور الرقمي | كل اللي في باقة الحضور الرقمي | design | Saudi voice. |
| Service packages: `store for-whom` | للبائعين الجاهزين بمنتجاتهم ووثائقهم. | للبائعين اللي منتجاتهم ووثائقهم جاهزة. | design | Previous phrasing was unnatural. |
| Service packages: `store feature 2` | قالب مجاني بهوية علامتك | قالب مجاني أضبطه على هوية علامتك | design | Personal. |
| Service packages: `store feature 6` | مساعدة خطوة بخطوة في توثيق سلة ومنصة الأعمال | أساعدك خطوة بخطوة في التوثيق على سلة ومنصة الأعمال | design | Read as if the platforms were being verified. |
| Service packages: `store not-included` | اشتراك سلة، والنطاق، ورسوم الدفع، وتصوير المنتجات. وملف Google، لأن المتاجر الإلكترونية فقط غير مؤهلة له. | اشتراك سلة، والنطاق، ورسوم الدفع، وتصوير المنتجات. وملف Google، لأن المتاجر اللي تبيع أونلاين بس ما تتأهل له. | design | Clearer about what "only" refers to. |
| Home page: `typewriter 1` | أبني مواقع للأعمال. | أسوي مواقع للأعمال. | design | Saudi voice. |
| Home page: `typewriter 3` | أجهّز موقعك ونطاقك وبريدك دفعة واحدة. | موقعك ونطاقك وبريدك، أضبطها لك مرة وحدة. | design | Saudi voice, breaks the repeated pattern. |
| Home page: `typewriter 5` | أصمّم وأبني وأُطلق، من البداية للنهاية. | أصمم وأبني وأطلق، من أولها لآخرها. | design | Spoken form. |
| Home page: `typewriter 6` | أحوّل البحث إلى قرارات. | أحوّل البحث لقرارات. | design | Spoken form. |
| Home page: `typewriter 7` | أحوّل الأفكار إلى منتجات تعمل. | الأفكار أحوّلها لمنتجات تشتغل. | design | Spoken word order. |
| Home page: `step 1` | أخبرني باحتياجك، وأرد عليك ببعض الأسئلة لنتأكد أنني الشخص المناسب. | قل لي إيش تحتاج. أرد عليك بكم سؤال عشان نتأكد إني الشخص المناسب. | design | Saudi voice. |
| Home page: `step 2` | النطاق والسعر والمدة مكتوبة قبل أن نبدأ. | قبل ما نبدأ، يوصلك نطاق العمل والسعر والمدة كتابة. | design | Saudi voice, clearer. |
| Home page: `job 1 text` | بنيت الموقع ثنائي اللغة، وعالجت مشاكل أرشفته في محركات البحث، وافتتحت متجر المؤسسة على أمازون. | بنيت الموقع باللغتين، وحليت مشاكل أرشفته في محركات البحث، وفتحت متجر المؤسسة على أمازون. | design | Plainer verbs. |
| Home page: `job 2 text` | عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول، سلّمتها جميعها في موعدها وعرضتها على قيادات مسك وهيونداي. | اشتغلت على عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول. سلمتها كلها في موعدها وعرضتها على قيادات مسك وهيونداي. | design | Two short sentences. |
| Buttons, form and messages: `meta.home.description` | أبني مواقع ومتاجر إلكترونية وتطبيقات للأعمال في السعودية، وأقدّم عملاً استراتيجياً مستقلاً. | أبني مواقع ومتاجر إلكترونية وتطبيقات للأعمال في السعودية، وأقدم خدمات استراتيجية مستقلة. | Claude | Translation-sounding phrase. |
| Buttons, form and messages: `a11y.skip` | تخطَّ إلى المحتوى | الانتقال إلى المحتوى | Claude | Conventional, no heavy vowel marks. |
| Buttons, form and messages: `hero.sr` | أبني مواقع ومتاجر إلكترونية للأعمال بالعربية والإنجليزية، من الفكرة حتى الإطلاق. | أسوي مواقع ومتاجر إلكترونية للأعمال بالعربي والإنجليزي، من الفكرة إلى الإطلاق. | design | Saudi voice. |
| Buttons, form and messages: `availability.label` | متاح لمشاريع جديدة | عندي مجال لمشاريع جديدة | design | How you would say it out loud. |
| Buttons, form and messages: `cta.work` | تصفّح أعمالي | شوف أعمالي | design | Saudi voice. |
| Buttons, form and messages: `services.title.a` | حضور رقمي لنشاطك، | نشاطك على الإنترنت، | design | Drops abstract marketing phrase. |
| Buttons, form and messages: `services.title.b` | بالعربية والإنجليزية. | بالعربي والإنجليزي. | design | Spoken form of the language names. |
| Buttons, form and messages: `contact.title.b` | لنحوّلها معًا إلى واقع. | نبنيها مع بعض؟ | design | Removes a stock phrase. |
| Buttons, form and messages: `contact.intro` | أخبرني بما تحتاجه ومتى، وسأرد عليك خلال يوم عمل واحد. | قل لي إيش تحتاج ومتى، وأرد عليك خلال يوم عمل واحد. | design | Saudi voice. |
| Buttons, form and messages: `contact.message.placeholder` | ما الذي تحتاجه، ومتى؟ | إيش تحتاج، ومتى؟ | design | Very formal before. |
| Buttons, form and messages: `contact.err.name` | أدخل اسمك من فضلك. | اكتب اسمك لو سمحت. | Claude | Softer, matches the other errors. |
| Buttons, form and messages: `contact.err.email` | أدخل بريدًا إلكترونيًا صحيحًا. | تأكد إن بريدك مكتوب صح. | design | Matches the other errors. |
| Buttons, form and messages: `contact.err.business` | أخبرني بنوع نشاطك. | اكتب لي نوع نشاطك. | Claude | Softer. |
| Buttons, form and messages: `contact.err.message` | أضف رسالة قصيرة عن احتياجك. | اكتب لي باختصار إيش تحتاج. | design | Less abstract. |
| Buttons, form and messages: `contact.err.summary.one` | يوجد حقل واحد يحتاج إلى مراجعتك. | حقل واحد يحتاج إلى مراجعة. | Claude | Drops filler. |
| Buttons, form and messages: `contact.err.summary.two` | يوجد حقلان يحتاجان إلى مراجعتك. | حقلان يحتاجان إلى مراجعة. | Claude | Drops filler. |
| Buttons, form and messages: `contact.err.summary.many` | يوجد {n} حقول تحتاج إلى مراجعتك. | {n} حقول تحتاج إلى مراجعة. | Claude | Drops filler. |
| Buttons, form and messages: `thanks.title` | شكرًا لك، سأرد عليك خلال يوم عمل واحد. | يعطيك العافية! أرد عليك خلال يوم عمل واحد. | design | Saudi thank-you. Your call. |

### Not changed, needs your decision

| Where | Question |
|---|---|
| `availability.label` | English says "freelance projects"; Arabic says "new projects". Which do you mean? |
| Section filter "تحليل" | English says "Toolkit"; Arabic says "Analysis". Intentional? |
| About, KM job | "Three product lines" is written as "ثلاثة خطوط إنتاج" (production lines). Which is right? |
| Packages, turnaround | "After materials arrive" is written as "after receiving the content". Does the clock also wait for products and documents? |
| Packages, Standard | "Up to 3 mailboxes" is written as "٣ حسابات" (accounts). |
| Packages, Store | "Card fees" is written as "payment fees"; "product photos" as "product photography". |
| Packages, Standard "for whom" | "Ready to look established" is written as "ready to look professional". |
| Post-quantum | "Lossy link" is written as "المتقطع" (intermittent); "firmware" as a general software update; "NCSC-endorsed" as "معتمد" (approved). |
| Post-quantum brief | "2 senior cryptographers" loses "senior"; "Policy report" is written as a recommendations report. |
| Post-quantum conclusion | "Absorbed by the link's own delay" reads oddly in both languages, and the simulation covers classical exchanges only. What do you want to claim? |
| Flight punctuality | "No rows lost" sits beside "duplicates and 25 blank rows removed". Does it mean no rows lost while loading the cleaned data? |
| Typewriter 6 | "أحوّل البحث لقرارات" still sounds a bit like a slogan. Alternative: "أدرس السوق وأقترح عليك الخطوة الجاية" (narrows "research" to the market). |
| Thank-you page | "يعطيك العافية!" is the most dialect-heavy choice. Keep it? |

### Smaller differences, not changed

| Where | Arabic compared with English |
|---|---|
| Post-quantum, backup HSM bullet | Arabic says the small team needs no on-call at all; English says "for failover" only. Arabic claims more. |
| Flight punctuality, map alt text | The body alt says flights "from Britain" (outbound only) and drops "world"; the cover alt drops "UK". |
| Flight punctuality, winter bullet | "Winter has its own worst list" loses "worst". |
| Post-quantum, technical details | The recommendation title drops "HSMs", the diagram alt drops "VLAN", and some prose says "جنيه" without "إسترليني" or £. |
| Jeddah, wording | "Same floor" became "same area"; slide alt texts drop "outdoor" (work ban) and "autonomous" (robot). |
| Jeddah, claims in both languages | "Nothing in Jeddah meets these needs" and "no new agreement needed" are broad. Please confirm you want to claim them. |
| MindVault | "Picks your next move" is "suggests" in the summary; the home screen alt drops "with counts". |
| Home and Amwaj | "Amazon.sa" is written as "أمازون" in the job entry and the Amwaj summary. |
| Home | "First email" is written as "first message". |
| `meta.home.title` | Drops "freelance". |

## After your feedback (2026-12-10)

You ticked review lines 1, 3, 38, 42, 65, 69 and 77 to be redone (a fresh Claude agent wrote the new
versions) and answered the decision questions. Q5 to Q9 and Q13 stay as they were. These supersede the
"After" column above. Check Q10: the conclusion is now worded as an expectation, in both languages.

| From | Where | Before | After |
|---|---|---|---|
| #1 | Redone line | شركات الطيران المجدولة تتصدر في قلة التأخير وثبات الأداء. | شركات الطيران المجدولة هي الأقل تأخيرًا والأكثر ثباتًا. |
| #3 | Redone line | احجز رحلتك، فتصلك المركبة إلى مكانك وتجمع معك المتجهين في الاتجاه نفسه. | احجز رحلتك، فيُجمع الركاب الذين يسلكون الطريق نفسه، وتصلك المركبة إلى مكانك. |
| #38 | Redone line | اقترحت مشروعًا تجريبيًا للتنقل الذكي في جدة، واعتمدت فيه على استبيان شمل ٥٠ ساكنًا وثلاث مقابلات مع الجهات المعنية. | مقترح مشروع تجريبي للتنقل الذكي في جدة، يستند إلى استبيان شمل ٥٠ مشاركًا وثلاث مقابلات مع الجهات المعنية. |
| #42 title | Redone line | حركة المدينة | كيف تتنقل جدة |
| #42 caption | Redone line | استبياني لخمسين ساكنًا: جميعهم يتنقلون بالسيارة، و٣٤ منهم يريدون تقليل اعتمادهم عليها. | أجريت استبيانًا شمل خمسين مشاركًا: جميعهم يتنقلون بالسيارة، و٣٤ منهم يريدون أن يقل اعتمادهم عليها. |
| #65 | Redone line | أسوي مواقع للأعمال. | أبني موقع لنشاطك التجاري. |
| #65 screen reader | Redone line | أسوي مواقع ومتاجر إلكترونية للأعمال | أبني مواقع ومتاجر إلكترونية للأعمال |
| #69 | Redone line | الأفكار أحوّلها لمنتجات تشتغل. | أحوّل فكرتك لمنتج يشتغل. |
| #77 | Redone line | عندي مجال لمشاريع جديدة | أستقبل مشاريع جديدة |
| Q1 | Availability (English) | Available for freelance projects | Available for new projects |
| Q2 | Filter, tags and headers (English) | Toolkit | Analysis |
| Q3 | About, KM job | لثلاثة خطوط إنتاج | لثلاثة خطوط منتجات |
| Q4 | All three packages | بعد استلام المحتوى | بعد استلام المواد |
| Q10 | Post-quantum conclusion | الـ١٬١٨٤ بايت الإضافية التي يضيفها مفتاح ما بعد الكم يمتصها تأخير الرابط نفسه. | من المتوقع أن يكون أثر الـ١٬١٨٤ بايت الإضافية في مفتاح ما بعد الكم محدودًا مقارنةً بتأخير الرابط نفسه. |
| Q10 | Post-quantum conclusion (English) | The extra 1,184 bytes a post-quantum key adds gets absorbed by the link’s own delay. | The extra 1,184 bytes a post-quantum key adds should matter little next to the link’s own delay. |
| Q11 | Flights, warehouse figure | صفًا في المستودع، دون فقدان أي صف | صفًا في المستودع، دون فقدان أي بيانات بعد تنظيفها |
| Q11 | Flights, warehouse figure (English) | Rows loaded into the warehouse, none dropped | Rows loaded into the warehouse, no clean data lost |
| Q12 | Typewriter 6 | أحوّل البحث لقرارات. | أدرس السوق وأقترح عليك الخطوة الجاية. |
| Participant | Jeddah, survey figure | ساكنًا شاركوا في الاستبيان | مشاركًا في الاستبيان |
| Participant | Jeddah, needs figure | احتياجات حددها السكان | احتياجات حددها المشاركون |
| Participant | Jeddah, slide 1 alt text | الاحتياجات الأربعة التي حددها السكان | الاحتياجات الأربعة التي حددها المشاركون |


## Services prototype port — 15 December 2026

Owner-authored prototype wording, retained verbatim for review as requested. No new Arabic translation was authored.

| Location | Arabic line | Review note |
|---|---|---|
| Services prototype 1 | الخدمات | Owner prototype; confirm wording and scope. |
| Services prototype 2 | نشاطك على الإنترنت، | Owner prototype; confirm wording and scope. |
| Services prototype 3 | بالعربي والإنجليزي. | Owner prototype; confirm wording and scope. |
| Services prototype 4 | ابدأ مشروعك | Owner prototype; confirm wording and scope. |
| Services prototype 5 | أساسية | Owner prototype; confirm wording and scope. |
| Services prototype 6 | حضور رقمي | Owner prototype; confirm wording and scope. |
| Services prototype 7 | صفحة وحدة بالعربي والإنجليزي، تخلي الناس يتصلون فيك أو يراسلونك أو يزورونك. | Owner prototype; confirm wording and scope. |
| Services prototype 8 | حتى ٦ أقسام، ونصوص قصيرة أكتبها لك | Owner prototype; confirm wording and scope. |
| Services prototype 9 | أزرار واتساب والاتصال والخريطة، مع نموذج تواصل | Owner prototype; confirm wording and scope. |
| Services prototype 10 | مراجعة ملف نشاطك على Google وتصحيحه | Owner prototype; confirm wording and scope. |
| Services prototype 11 | ربط الدومين وإعداد Google Search Console | Owner prototype; confirm wording and scope. |
| Services prototype 12 | ٥ أيام عمل بعد استلام المواد | Owner prototype; confirm wording and scope. |
| Services prototype 13 | دعم لمدة ٧ أيام | Owner prototype; confirm wording and scope. |
| Services prototype 14 | غير مشمول: | Owner prototype; confirm wording and scope. |
| Services prototype 15 | الشعار، والتصوير، ونظام الحجوزات، والإعلانات. | Owner prototype; confirm wording and scope. |
| Services prototype 16 | اختر باقة أساسية | Owner prototype; confirm wording and scope. |
| Services prototype 17 | متكاملة | Owner prototype; confirm wording and scope. |
| Services prototype 18 | موقع تعريفي | Owner prototype; confirm wording and scope. |
| Services prototype 19 | حتى ٥ صفحات توضح إيش تقدم ومين وراه، ومعها بريد رسمي باسم نشاطك. | Owner prototype; confirm wording and scope. |
| Services prototype 20 | كل اللي في باقة الحضور الرقمي | Owner prototype; confirm wording and scope. |
| Services prototype 21 | صفحات مثل: الرئيسية، والخدمات، والفريق، والمعرض، وتواصل معنا | Owner prototype; confirm wording and scope. |
| Services prototype 22 | نموذج لطلب الحجز أو الاستشارة، أو رابط لأداة الحجز اللي تستخدمها | Owner prototype; confirm wording and scope. |
| Services prototype 23 | بريد إلكتروني رسمي، حتى ٣ حسابات | Owner prototype; confirm wording and scope. |
| Services prototype 24 | ترتيب كامل لملف نشاطك على Google: أوقات العمل، والخدمات، والصور | Owner prototype; confirm wording and scope. |
| Services prototype 25 | تعديلات مجانية على النصوص والصور لمدة ٣٠ يومًا | Owner prototype; confirm wording and scope. |
| Services prototype 26 | ١٠ أيام عمل بعد استلام المواد | Owner prototype; confirm wording and scope. |
| Services prototype 27 | دعم لمدة ١٤ يومًا | Owner prototype; confirm wording and scope. |
| Services prototype 28 | الدفع الإلكتروني، وتسجيل الدخول، وكتابة المدونة. | Owner prototype; confirm wording and scope. |
| Services prototype 29 | اختر باقة متكاملة | Owner prototype; confirm wording and scope. |
| Services prototype 30 | متجر | Owner prototype; confirm wording and scope. |
| Services prototype 31 | متجر إلكتروني | Owner prototype; confirm wording and scope. |
| Services prototype 32 | منتجاتك على سلة، جاهزة تستقبل الطلبات والمدفوعات باللغتين. | Owner prototype; confirm wording and scope. |
| Services prototype 33 | بناء المتجر على حسابك في سلة، بقالب أضبطه على هوية علامتك | Owner prototype; confirm wording and scope. |
| Services prototype 34 | ٢٠ منتجًا مع التصنيفات والعناوين باللغتين | Owner prototype; confirm wording and scope. |
| Services prototype 35 | ٣ بنرات، وصفحات السياسات، وزر واتساب | Owner prototype; confirm wording and scope. |
| Services prototype 36 | إعداد الدفع والشحن، وأساعدك خطوة بخطوة في التوثيق على سلة ومنصة الأعمال | Owner prototype; confirm wording and scope. |
| Services prototype 37 | اشتراك سلة، والدومين، ورسوم الدفع، وتصوير المنتجات. | Owner prototype; confirm wording and scope. |
| Services prototype 38 | اختر باقة متجر | Owner prototype; confirm wording and scope. |
| Services prototype 39 | مرّر أو اضغط على الباقة عشان تشوف التفاصيل. | Owner prototype; confirm wording and scope. |
| Services prototype 40 | كل الباقات فيها | Owner prototype; confirm wording and scope. |
| Services prototype 41 | عربي وإنجليزي، من اليمين لليسار | Owner prototype; confirm wording and scope. |
| Services prototype 42 | تصميم للجوال أولًا | Owner prototype; confirm wording and scope. |
| Services prototype 43 | جولتين تعديل | Owner prototype; confirm wording and scope. |
| Services prototype 44 | استضافة مجانية باسمك | Owner prototype; confirm wording and scope. |
| Services prototype 45 | دومينك وبريدك الحالي يبقون مثل ما هم | Owner prototype; confirm wording and scope. |
| Services prototype 46 | إضافات | Owner prototype; confirm wording and scope. |
| Services prototype 47 | باقة المتابعة الشهرية: | Owner prototype; confirm wording and scope. |
| Services prototype 48 | حتى ٤ تحديثات للمحتوى في الشهر، وأتأكد إن الموقع والنموذج شغالين. توقفها متى ما تبغى. | Owner prototype; confirm wording and scope. |
| Services prototype 49 | صفحات إضافية فوق اللي في باقتك | Owner prototype; confirm wording and scope. |
| Services prototype 50 | ١٠ منتجات إضافية لمتجرك | Owner prototype; confirm wording and scope. |
| Services prototype 51 | ملف Google لحاله، أجهزه أو أصححه | Owner prototype; confirm wording and scope. |
| Services prototype 52 | محتار أي باقة تناسبك؟ | Owner prototype; confirm wording and scope. |
| Services prototype 53 | أقدر أدرس سوقك ومنافسيك أول، وبعدها أقترح عليك إيش نبني. | Owner prototype; confirm wording and scope. |
| Services prototype 54 | اسألني أيها يناسبك | Owner prototype; confirm wording and scope. |

## Design fixes, step 3: hero animation control

| Key | Arabic | Why unsure |
|---|---|---|
| `hero.pause` | أوقف الحركة | Exact plan wording; owner to review the soft Saudi voice. |
| `hero.resume` | شغّل الحركة | Exact plan wording; owner to review the soft Saudi voice. |

## Design fixes, step 6: routes to the contact form

| Key | Arabic | Why unsure |
|---|---|---|
| `project.cta.title` | عندك مشروع في بالك؟ | Exact plan wording; owner to review the soft Saudi voice. |
| `project.cta.button` | اكتب لي عنه | Exact plan wording; owner to review the soft Saudi voice. |
| `services.ask` | اسألني أيها يناسبك | Exact plan wording; owner to review the soft Saudi voice. |

## Design fixes, step 8: designed 404 pages

| Key | Arabic | Why unsure |
|---|---|---|
| `notfound.title` | ما لقينا الصفحة | Exact plan wording; owner to review the soft Saudi voice. |
| `notfound.text` | يمكن الصفحة انتقلت، أو فيه خطأ في العنوان. | Exact plan wording; owner to review the soft Saudi voice. |
| `notfound.home` | ارجع للرئيسية | Exact plan wording; owner to review the soft Saudi voice. |

## Owner wording: domain

| Key/place | New Arabic | Note |
|---|---|---|
| `src/content/projects/ar/amwaj.mdx:3` summary | بنيت موقع باللغتين لمؤسسة عائلية للأدوات الصحية في جدة، وأمّنت الدومين والبريد، وجهزت لها متجر على أمازون. | Owner asked for دومين instead of النطاق |
| `src/content/projects/ar/amwaj.mdx:52` card title | الدومين والبريد | Owner asked for دومين instead of النطاق |
| `src/content/projects/ar/amwaj.mdx:53` card text | ضبطت DNS عبر Cloudflare، وجهزت بريد Microsoft 365 على دومين المؤسسة. | Owner asked for دومين instead of النطاق |
| `src/content/projects/ar/amwaj.mdx:64` section title | الدومين والبريد | Owner asked for دومين instead of النطاق |
| `src/data/packages.ts:72` starter feature | ربط الدومين، واستضافة مجانية باسمك | Owner asked for دومين instead of النطاق |
| `src/data/packages.ts:160` store notIncluded | اشتراك سلة، والدومين، ورسوم الدفع، وتصوير المنتجات. وملف Google، لأن المتاجر اللي تبيع أونلاين بس ما تتأهل له. | Owner asked for دومين instead of النطاق |
| `src/i18n/home.ts:89` typewriter phrase 3 | موقعك ودومينك وبريدك، أضبطها لك مرة وحدة. | Owner asked for دومين instead of النطاق |


## Catalogue and showcase objects — 17 Dec 2026

| Key | Arabic | Why unsure |
|---|---|---|
| `work.catalogue` | فهرس الأعمال | Exact prototype label; owner to review. |
| `work.notes` | ملاحظات | Exact prototype label; owner to review. |
| `amwaj.notes[0]` | العربي أولًا من اليمين لليسار، والإنجليزي معه | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `amwaj.notes[1]` | دومين وبريد محميين بـ SPF، DKIM، DMARC | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `amwaj.notes[2]` | متجر على أمازون السعودية، شغال ويبيع | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `amwaj.catalogue.call` | ٣٨١٫١٤٢ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.catalogue.title` | أمواج الخليج : متجر صار على الإنترنت. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.catalogue.imprint` | جدة : مؤسسة عائلية، ٢٠٢٦. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.catalogue.collation` | موقع واحد (عربي وإنجليزي) ؛ متجر على أمازون السعودية. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.catalogue.subjects` | ١. التجارة الإلكترونية. ٢. مواقع ثنائية اللغة. ٣. الأدوات الصحية. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.ariaLabel` | إيصال أول عملية بيع على أمازون السعودية | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.header` | أمازون السعودية | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.subtitle` | أول عملية بيع | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.date` | ١١ نوفمبر ٢٠٢٦ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.time` | ٤:٢٠ م | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.item` | خلاط مغسلة Tredex بذراع واحد، كروم | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.quantity` | الكمية ١ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `amwaj.artifact.footer` | الشحن من أمازون · توصيل في اليوم التالي | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.notes[0]` | يقرأ أفكارك وأهدافك ومشاريعك، ويختار لك خطوة وحدة تستاهل التنفيذ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `mindvault.notes[1]` | حماية على مستوى الصفوف: كل مستخدم يوصل لبياناته بس | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `mindvault.notes[2]` | تسجيل دخول بـ Apple وGoogle، أو بالبريد وكلمة المرور | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `mindvault.catalogue.call` | ٠٠٥٫٣ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.catalogue.title` | مايند فولت : تطبيق تصير فيه الأفكار خطط. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.catalogue.imprint` | App Store : عمل فردي، ٢٠٢٦. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.catalogue.collation` | تطبيق آيباد واحد ؛ React Native وSupabase. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.catalogue.subjects` | ١. تطبيقات الإنتاجية. ٢. الذكاء الاصطناعي. ٣. التخطيط. | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.ariaLabel` | ملصق شحن: مايند فولت وصل App Store في ٢٠٢٦ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.stamp` | تم الشحن | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.year` | ٢٠٢٦ | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[0].label` | إلى | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[0].value` | App Store · للآيباد أولًا | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[1].label` | من | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[1].value` | عمل فردي، من قاعدة البيانات إلى الإطلاق | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[2].label` | المحتوى | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.rows[2].value` | ١٧ جدول بيانات، وبدون خوادم منفصلة | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `mindvault.artifact.linkLabel` | شوفه على App Store | Exact prototype copy; owner to review wording and mixed Arabic/Latin text. |
| `jeddah-last-mile.notes[0]` | جميع المشاركين الـ٥٠ يتنقلون بالسيارة، و٣٤ منهم يريدون تقليل اعتمادهم عليها | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.notes[1]` | حلّان في مشروع تجريبي واحد: حافلة عند الطلب وروبوت لصف السيارات | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.notes[2]` | الإطلاق ضمن اتفاقية مجموعة هيونداي القائمة مع الهيئة العامة للنقل | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.catalogue.call` | ٣٨٨٫٤ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.catalogue.title` | الميل الأخير في جدة : مقترح مشروع تجريبي للتنقل الذكي. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.catalogue.imprint` | سيول : مسك × مجموعة هيونداي موتور، ٢٠٢٦. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.catalogue.collation` | عرض تقديمي ؛ استبيان شمل ٥٠ مشاركًا ؛ ٣ مقابلات. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.catalogue.subjects` | ١. المدن الذكية. ٢. التنقل الحضري. ٣. جدة. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.ariaLabel` | تذكرة المشروع التجريبي: الميل الأخير في جدة، عُرض في سيول في ٢٣ أغسطس ٢٠٢٦ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.kicker` | تذكرة المشروع التجريبي | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.title` | الميل الأخير في جدة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[0].label` | المسار | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[0].value` | وسط جدة ← كامل المدينة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[1].label` | الحافلة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[1].value` | عند الطلب | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[2].label` | المواقف | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.rows[2].value` | روبوت | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.stats[0].value` | ٥٠ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.stats[0].label` | مشاركًا | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.stats[1].value` | ٣٤ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.stats[1].label` | يريدون تقليل القيادة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `jeddah-last-mile.artifact.footer` | سيول · ٢٣ أغسطس ٢٠٢٦ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.notes[0]` | نظام هجين: يبقى آمنًا ما دام أحد النصفين، التقليدي أو ما بعد الكم، صامدًا | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.notes[1]` | تأخير الشبكة هو العامل الأكبر: حتى ٩٩٪ من زمن المصافحة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.notes[2]` | ١٦٥ ألف جنيه مقدمًا، نحو ٨٪ من ميزانية المليوني جنيه | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.catalogue.call` | ٠٠٥٫٨٢ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.catalogue.title` | تبادل المفاتيح ما بعد الكم : لأسرار يجب أن تبقى آمنة ٥٠ عامًا. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.catalogue.imprint` | لندن : جامعة كينغستون، ٢٠٢٦. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.catalogue.collation` | تقرير توصيات ؛ محاكاة بلغة Python. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.catalogue.subjects` | ١. التشفير. ٢. الحوسبة الكمية. ٣. أمن الشبكات. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.ariaLabel` | ظرف مختوم: توصية سرية للجهة X | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.kicker` | سري · الجهة X | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.recommendation.label` | التوصية | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.recommendation.value` | تبادل هجين X25519MLKEM768 على وحدات Thales Luna A790 | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.score.label` | التقييم | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.score.value` | ٤٫٥٠ من ٥ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.cost.label` | التكلفة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.cost.value` | ١٦٥ ألف جنيه مقدمًا · ٩٦ ألفًا سنويًا | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.notes[0]` | عالجت ستة أنواع من مشكلات البيانات قبل النمذجة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.notes[1]` | مخطط نجمي: جدول حقائق واحد وأربعة أبعاد | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.notes[2]` | يبلغ التأخير ذروته في يوليو كل عام، وتنخفض الذروة كل مرة: ٢٨ ثم ٢٧ ثم ٢٢ دقيقة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.catalogue.call` | ٣٨٧٫٧ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.catalogue.title` | انضباط مواعيد الرحلات في بريطانيا : ثلاث سنوات من التأخيرات، في نموذج بيانات ولوحات تحليلية. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.catalogue.imprint` | لندن : جامعة كينغستون، ٢٠٢٦. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.catalogue.collation` | ٣٦ ملف CSV ؛ مستودع بيانات على Oracle ؛ ٤ لوحات في Tableau. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.catalogue.subjects` | ١. السفر الجوي. ٢. مستودعات البيانات. ٣. تصوير البيانات. | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.ariaLabel` | بطاقة صعود: انضباط مواعيد الرحلات في بريطانيا، من ٣٦ ملف CSV إلى مستودع بيانات على Oracle | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.kicker` | بطاقة صعود | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.route[0].label` | ٣٦ ملفًا | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[0].label` | الصفوف | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[0].value` | ١٢٠٬٥٥٩ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[1].label` | البوابة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[2].label` | شركات الطيران | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[2].value` | ٣٧٥ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[3].label` | المطارات | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.stats[3].value` | ٦٧٨ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.delay.label` | ذروة التأخير في يوليو | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.delay.value` | ٢٨ ← ٢٧ ← ٢٢ دقيقة | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `flight-punctuality.artifact.years` | ٢٠٢٣ · ٢٠٢٤ · ٢٠٢٥ | Exact prototype copy; review soft Saudi voice, especially MSA wording (e.g. يريدون / يبلغ / آمنًا). |
| `post-quantum.artifact.duration.label` | يبقى سرًا | Owner decision, 17 Dec 2026: 50-year duration instead of 2076; review wording. |
| `post-quantum.artifact.duration.value` | ٥٠ سنة | Owner decision, 17 Dec 2026: 50-year duration instead of 2076; review wording. |
| `ui.video.play` / `ui.video.pause` | شغّل الفيديو / أوقف الفيديو | Prototype copy, 17 Dec 2026 (Amwaj video). |
| `ui.video.language` | لغة الموقع | Prototype copy, 17 Dec 2026. |
| `ui.video.amwaj.en` / `ui.video.amwaj.ar`, `amwaj.mdx` Video labels | تصفح موقع أمواج الخليج بالإنجليزي / بالعربي | Prototype copy, 17 Dec 2026. |
| `ui.dashboard.views` | طريقة العرض | New (Stage B, 17 Dec 2026): label of the dashboard view switch. |
| `ui.dashboard.source` | المصدر: {source} | New: dashboard source line. |
| `ui.dashboard.stamp.*` | بيانات تجريبية / بيانات عامة / بيانات شخصية / القيم مخفية | New: data stamps on the dashboard and model card. |
| `ui.dashboard.table` | بيانات الرسم | New: caption of the screen-reader data table. |
| `ui.dashboard.hiddenNote` | القيم مخفية، والرسم يبيّن الشكل فقط. | New: screen-reader note for hidden dashboards. |
| `ui.chart.zone` | المنطقة {n} | New: heart-rate zone legend. |
| `ui.chart.unit.min` / `.bpm` / `.pace` | {n} دقيقة / {n} نبضة/دقيقة / {n} لكل كم | New: chart tick units. Is "نبضة/دقيقة" the right short form? |
| `ui.chart.zones.aria` / `.ariaHidden` | أعمدة متراكبة، عمود لكل أسبوع … | New: screen-reader description of the weekly zones chart. |
| `ui.chart.paceHr.aria` / `.ariaHidden` | رسم نقطي، نقطة لكل جرية … | New: screen-reader description of the pace chart. "جرية" (one run) is light dialect; check. |
| `ui.chart.col.*` | بداية الأسبوع / المنطقة {n} (دقيقة) / التاريخ / المسافة (كم) / سرعة الجري (دقيقة/كم) / متوسط النبض (نبضة/دقيقة) | New: data table headers. "سرعة الجري" is used for pace (min/km) throughout; "الوتيرة" is the stricter term. |
| `ui.modelcard.*` | بطاقة النموذج / النموذج / البيانات / المهمة / الاستخدام المقصود / تحفّظات | New: model card title and row labels. |
| `running.title` | سرعة الجري ونبض القلب | New project title (EN "Pace vs heart rate"). |
| `running.summary` | لوحة بيانات من جرياتي المسجّلة على Apple Watch: … | New project summary. |
| `running.cover.alt` | غلاف مؤقت للوحة سرعة الجري ونبض القلب | Placeholder cover alt. |
| `running.kicker` / `running.tagline` | تحليل · بيانات شخصية / ثلاثة أشهر من جرياتي، في رسمين. | New. |
| `running.meta` | البيانات / الفترة / عدد الجريات / السنة and values | New. |
| `running.notes` | ٣٧ جرية خلال ١٤ أسبوعًا، من تصدير Apple Health / تراوحت المسافة الأسبوعية بين ٨٫٠ و٤٤٫١ كم / أطول جرية: ١٨٫٠١ كم | New. |
| `running.artifact.*` | بدون نموذج: إحصاءات وصفية فقط / … / عدّاء واحد، ومتوسط النبض لكل جرية يخفي تغيّره أثناء الجري | New model card values. |
| `running.showcase.media` | الجري · Apple Watch / ساعتي Apple Watch (تصدير Apple Health)… / كل أسبوع / السرعة مقابل النبض and the two captions | New dashboard title, source, view labels and captions. |
| `running` body | Stat labels, section title "اللوحة" and lead, closing note "المنشور هنا: …" | New case-study copy. "وما نشرت" is light dialect; check. |
| `running.meta[0].value` | ساعة Apple Watch (تصدير Apple Health) | Starts with an Arabic word so the line reads cleanly right to left. |

| `running.showcase.media.views[0].notes[1]` | أكثر وقت في مناطق النبض: أسبوع ٧ ديسمبر | Stage C callout on the tallest weekly stack (sum of Z1–Z5); derived from the data, owner language review pending. |
| `home.services.addons[].name` | المتابعة الشهرية / صفحات إضافية / منتجات إضافية / ملف Google | New short add-on names (EN Care plan / Extra pages / More products / Google listing) shown inline in the Services fine print; the full existing text appears in a popover. Owner asked for the band to fit two lines (18 Dec 2026). |
| `home.services.inclusions[]` (title + text), `home.services.flow[]`, `ui services.flow` | Included tiles: عربي وإنجليزي / اللغتين، وباتجاه صحيح من اليمين لليسار. · الجوال أولًا / أصمم للجوال أول، وبعدها الشاشات الأكبر. · استضافة باسمك / استضافة مجانية، ودومينك وبريدك يبقون مثل ما هم. · جولتين تعديل / جولتين تعديل عشان يطلع مثل ما تبغاه. Flow: راسلني ← يوصلك عرض مكتوب فيه السعر ← أبنيه وأسلمك كل شيء. Label: كيف نشتغل | Claude, from the owner's existing inclusions and steps (tiles redesign, 18 Dec 2026) |
| `home.services.inclusions[]`, `home.services.addons[].text`, `home.services.flow[]`, `ui services.ask` | Reworded for clarity (replaces the 18 Dec tiles row): لغتين / العربي من اليمين لليسار، والإنجليزي من اليسار لليمين. · مصمم للجوال / أصممه للجوال أول، وبعدها للشاشات الأكبر. · استضافة مجانية / باسمك، ودومينك وبريدك الحالي يبقون مثل ما هم. · جولتين تعديل / تراجع الموقع وتقول لي إيش أعدل، مرتين. Add-ons: حتى ٤ تحديثات للمحتوى في الشهر، وأتأكد بانتظام إن الموقع ونموذج التواصل شغالين. توقفها متى ما تبغى. · صفحات أكثر من اللي في باقتك. · ١٠ منتجات إضافية في متجرك. · أجهز ملف نشاطك في Google أو أصححه، بدون باقة. Flow: ترسل لي ← أرسل لك عرض مكتوب فيه السعر ← أبني الموقع وأسلمك إياه. Link: اسألني وأقترح عليك | Claude, wording pass (18 Dec 2026); owner revisits all EN/AR copy in the next PR |
| `home.services.inclusions[1]` | للجوال والكمبيوتر / يشتغل زين على الاثنين، والأولوية للجوال. | Owner asked for "phone and desktop, with a focus on phones" (18 Dec 2026); EN: Phone and desktop / Works well on both, with phones as the priority. |
| `ui contact.sending` | جاري الإرسال… | Claude, motion-craft Stage C (18 Dec 2026): status shown and announced while the contact form posts (EN: Sending…). |
| `home.about.jobs[].points` | Amwaj: بنيت موقع المؤسسة باللغتين، amwajk.com، على Astro وNetlify وأطلقته. · حليت أخطاء الأرشفة في Google Search Console اللي سببها تعارض التحويلات والروابط الأساسية، وأضفت أدوات تحليل الزيارات. · قارنت أمازون وزد وسلة في الرسوم والهوامش، وبعدها فتحت متجر المؤسسة على أمازون بستة منتجات سعّرتها على نقطة التعادل وهامش الربح. Misk × HMG: عشرة مشاريع في أبحاث السوق والتنظيمات وتصميم الحلول للسعودية والإمارات، سلمتها كلها في موعدها. · جهزت مقترح مشروع تجريبي للتنقل الذكي في جدة، مبني على استبيان شارك فيه ٥٠ مشارك وثلاث مقابلات مع جهات معنية. · رسمت خريطة قطاع الطاقة في الإمارات، وكتبت نظرة مستقبلية على المشاريع الكبرى في السعودية، وعرضت الشغل على قيادات مسك وهيونداي. KM: كتبت صفحات المنتجات ومواصفاتها باللغتين لصناديق الشاحنات المبردة وغرف التبريد والألواح المعزولة. · حوّلت الوثائق الهندسية لمحتوى بيع يفهمه المشتري بدون خلفية هندسية. | Claude, from the owner's Nov 2026 CV for the expandable experience rows (19 Dec 2026). Check "الروابط الأساسية" for canonical tags and "نظرة مستقبلية" for "outlook". |
| `ui about.experience/skills/education`, `ui about.skillCount.*`, `home.about.skills[]`, `home.about.education` | Labels: الخبرات · المهارات · التعليم. Counts: ١٠ مهارات (٣ إلى ١٠) / ١١ مهارة (١١ فأكثر), Arabic-Indic digits. Groups: البناء / مواقع وتطبيقات وبيانات · الأعمال / من البحث إلى دراسة الجدوى · الذكاء الاصطناعي / في البحث والتنفيذ. Skills: نمذجة البيانات · جمع المتطلبات · قصص ورحلات المستخدم · مخططات العمليات · أبحاث السوق والأنظمة · المقارنة المرجعية · خرائط أصحاب المصلحة · تحليل دخول السوق · نمذجة التدفق النقدي · التسعير والهوامش · تحسين محركات البحث · العروض التقديمية · وكلاء البرمجة الذاتيين · هندسة الأوامر · البحث بمساعدة النماذج اللغوية · تقييم حالات استخدام الذكاء الاصطناعي (tool names stay Latin). Education: بكالوريوس علوم الحاسب (مع مرتبة الشرف) · جامعة كينغستون · لندن · يوليو ٢٠٢٦ · مرتبة الشرف الأولى. · المواد: ريادة الأعمال الرقمية · نمذجة البيانات المتقدمة · أمن الشبكات | Claude's draft for the new Skills and Education part of About (19 Dec 2026). Check "دراسة الجدوى" for "commercial case" and "المقارنة المرجعية" for benchmarking. |
| `ui contact.title.b` | خلينا نبنيها مع بعض. | Owner's wording (19 Dec 2026): replaces نبنيها مع بعض؟ so the heading is a question followed by a statement, like the English. |
| `ui contact.err.send`, `ui receipt.title/date/status/close` | ما وصلت رسالتك. جرّب مرة ثانية. · إيصال الطلب · التاريخ · الحالة · تخطي | Claude, for the receipt pop-up that replaces the thank-you redirect (20 Dec 2026). EN: Your message didn’t go through. Please try again. · Inquiry receipt · Date · Status · Done. "تخطي" is the owner's choice for the close button. |
