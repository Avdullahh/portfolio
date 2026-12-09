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
| `contact.direct` | أو راسلني على بريدي مباشرة: | New: shown only once an email is set in `site.ts`. |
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
