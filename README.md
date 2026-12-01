# علوم — اختبار العلوم الثالث للصف الأول

موقع لتحضير طفل الصف الأول لاختبار العلوم الثالث (الثلاثاء ٨ ديسمبر ٢٠٢٦): الجزء الثاني من الكتاب، الوحدة الثانية
«جسم الإنسان»، الفصل الأول «الحواس الخمس» (ص ٣٢–٦٤)، بدروسه الثمانية كما في بطاقة المدرسة: أجزاء جسم الإنسان،
كيف نرى، كيف نسمع، حاسة الشم، حاسة اللمس، طعم الأشياء، ماذا نأكل، والأطعمة الصالحة للأكل.
الاختبار الثاني (المواطن الطبيعية) أزيل.

- الأسئلة بأسلوب بنك أسئلة الوزارة لهذا الفصل (ص ٢٩–٤٢) وتقويمات الكتاب: ✓ في المربع، ✓/✗، جدول الأرقام،
  التصنيف بالأرقام (الملمس، الطعم)، أجب عن المطلوب، حوّط الكلمة، حدد على الرسم، ضع البيانات على الرسم، حوّط الصور.
- ٩٧ سؤالًا، وكثير منها يسحب صورًا وإجابات جديدة كل جولة. الصور من الكتاب وبنك الأسئلة (`scripts/crop-pictures.py`)،
  والأشياء الصغيرة والأطعمة مرسومة كإيموجي.
- **تدرب**: ٨ أسئلة من الدرس. **نموذج الاختبار**: ١٢ سؤالًا مرتبة مثل بنك الوزارة.
- الصوت: مريم عيسى باللهجة الكويتية. سجلت أسئلة هذا الاختبار وخياراته وجداوله في ١ ديسمبر (١٤٢ مقطعًا بدون «…»)،
  وشرح ما بعد الإجابة يظهر مكتوبًا حتى يتجدد رصيد الصوت ويسجل (`FACTS_SPOKEN` في `src/data/catalog.ts`).

## نسختان
- **علوم - بنات** (`science-grade1`): الصفحة الرئيسية `/science-grade1-quiz/`.
- **علوم - أولاد** (`science-grade1-boys`): الصفحة `/science-grade1-quiz/boys/`.

النسختان تشتركان في الأسئلة والأصوات؛ الجمل التي تخاطب الطفل في `YOU_LINES` (`ar/ui/girls/`، `ar/ui/boys/`) وفي `src/audience.ts`.
لكل نسخة نتائجها ونجومها الخاصة.

## الحالة
الاختبار الثالث منشور ومربوط بالـ Hub (1 ديسمبر 2026): https://haya-nt3lm.com/science-grade1-quiz/ و`/boys/`، والهجرة 035
(97 سؤالًا لكل نسخة). التعيينات لم تتغير.

## Development
```bash
npm install
npm run dev            # preview mode at http://127.0.0.1:4183
npm run check          # lint, types, unit tests, seed check, preview build
npx playwright test    # iPhone/iPad WebKit + desktop Chromium flows and Hub contract
npm run build:hub      # production Hub build into dist-hub/ (base /science-grade1-quiz/)
```

- Content and permanent question keys: `src/data/catalog.ts`
- Narration: `python3 scripts/generate-audio.py` (skips unchanged clips), `python3 scripts/check-audio.py` (local whisper check, no cloud)
- Preview page: `npm run build:preview && node scripts/make-artifact-page.mjs` (one page for both copies; `#boys` opens the boys' copy)
- Pictures: `python3 scripts/crop-pictures.py <renders> public/pics` (from the Ministry book, PDF page = printed + 71)
- Hub seed: `npm run generate:hub-seed` → `integration/seed-science-grade1.sql`

## Sound after leaving the page
Safari on iPhone and iPad takes the sound away from a page that is left (another app, the home screen,
a locked screen) and wakes it only inside a finished tap, not when the finger goes down. Since 8 November
2026, leaving the page stops what is being said, and the first tap after coming back starts a fresh sound
context (`src/audio/context.ts`); clips still loading are decoded again in it. `tests/e2e/sound.spec.ts`
checks it, under that tap rule too.

## Narration notes of 8 November 2026
The family asked for no sighs, Kuwaiti words and Kuwaiti numbers. 45 of Maryam's clips were recorded
again: every clip with a breath of 0.24 s or more at a «…» pause, every «نحوط» (now «نحط دائرة على»),
counts said «ثلاثة», «خمسة», «فديت» removed from the cheers, and «السيكل» changed to «القاري». The voice
read «القاري» the formal way («القارئ»), so it is sent as «الگاري» (`voiced()` in `src/data/catalog.ts`);
the screen keeps «القاري». `tests/unit/catalog.test.ts` holds these rules.
