// Content for «علوم» — the third Grade 1 science test (Tuesday 8 December 2026): the book's part two,
// unit two «جسم الإنسان», chapter one «الحواس الخمس» (pages 32–67). The school's card names eight lessons:
//   body    — «ما أجزاء جسم الإنسان؟» (pages 32–34)
//   sight   — «كيف نرى الأشياء؟» (pages 35–38)
//   hearing — «كيف نسمع الأصوات؟» (pages 39–42)
//   smell   — «كيف تساعدنا حاسة الشم؟» (pages 43–46)
//   touch   — «كيف نكتشف الأشياء بحاسة اللمس؟» (pages 47–51)
//   taste   — «كيف نعرف طعم الأشياء؟» (pages 52–56)
//   eating  — «ماذا نأكل؟» (pages 57–60)
//   edible  — «ما الأطعمة الصالحة للأكل؟» (pages 61–64)
//
// The questions copy the styles of the Ministry's question bank for this term (بنك الأسئلة،
// العلوم، الصف الأول، 2026-2027, pages 29–42) and of the book's own evaluations: ✓ in the box,
// ✓/✗ sentences, the numbers table, sorting by numbers, «حوّط الكلمة», labels and circles on the
// body drawing, circling pictures. Each question shows the paper's own instruction line.
// Pictures are the book's photos and the bank's drawings (public/pics/); small objects and foods
// are drawn as pictures (emoji). Screen text has no diacritics (family preference).
//
// Narration: Maryam Essa (Kuwaiti), in Kuwaiti dialect, written for this test (1 December 2026),
// without «…» pauses (they were read as sighs). The moments' lines (cheers, kind words) are the
// ones recorded for this quiz in November. Lines that both copies share never speak to a girl
// or a boy; the few that do are recorded twice (`ar/ui/girls/…`, `ar/ui/boys/…`).
// Question keys are permanent Hub ids: never rename or reuse one.
// This file is self-contained so Node scripts can import it directly.

// The same lessons are published twice: «علوم - بنات» speaks to a girl and
// «علوم - أولاد» to a boy. Each copy is its own Hub quiz with its own results.
export type Audience = 'girls' | 'boys'

export const AUDIENCES: Record<Audience, { quizId: string; title: string }> = {
  girls: { quizId: 'science-grade1', title: 'علوم - بنات' },
  boys: { quizId: 'science-grade1-boys', title: 'علوم - أولاد' },
}

export type TopicId = 'body' | 'sight' | 'hearing' | 'smell' | 'touch' | 'taste' | 'eating' | 'edible'

/** How the child answers: one choice, circling pictures, colouring, numbers in rows, or a picture. */
export type QuestionKind = 'pick' | 'circle' | 'color' | 'rows' | 'scene'

/** The paper's question styles, used to lay the mock test out like the Ministry's model. */
export type Format = 'tick' | 'tf' | 'choose' | 'word' | 'sort' | 'table' | 'homes' | 'number' | 'scene' | 'color' | 'cross' | 'circle'

/**
 * What a tile shows:
 *   pic:<id>          one of the book's pictures
 *   pics:<id>+<id>    two pictures side by side (a group card)
 *   txt:<text>        a word or a short sentence
 *   tf:<yes|no>       the ✓ or ✗ mark
 */
export type ArtRef = string

export type Random = () => number

const DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
/** A number in the book's digits. */
export const A = (value: number) => String(value).replace(/\d/g, (d) => DIGITS[Number(d)]!)

// ── The book's pictures ───────────────────────────────────────────────────
/** Cropped from the book and the question bank (scripts/crop-pictures.py); the name is what the picture shows. */
export const PICS = {
  // كيف نرى الأشياء؟
  eye: 'العين',
  'eye-sun': 'النظر إلى أشعة الشمس',
  'eye-rub': 'فرك العينين',
  'eye-screen': 'الاقتراب من الشاشة',
  'eye-tablet': 'الجهاز اللوحي لوقت طويل',
  'eye-sunglasses': 'النظارة الشمسية',
  'eye-far-tv': 'الجلوس بعيدا عن التلفاز',
  'eye-wash': 'غسل العين بالماء',
  // كيف نسمع الأصوات؟
  ear: 'الأذن',
  'ear-loud': 'الأصوات العالية',
  'ear-cotton': 'العبث بالأذن',
  'ear-headphones': 'السماعات لمدة طويلة',
  'ear-bird': 'صوت هادئ',
  'ear-tissue': 'تنظيف الأذن بمنديل رطب',
  'ear-low': 'صوت منخفض في السماعات',
  // كيف تساعدنا حاسة الشم؟
  nose: 'الأنف',
  'nose-dirty': 'عدم تنظيف الأنف',
  'nose-dust': 'الغبار والدخان',
  'nose-spray': 'شم الروائح الخطرة',
  'nose-tissue': 'تنظيف الأنف بمنديل',
  'nose-wash': 'غسل الأنف بالماء',
  'nose-mask': 'تغطية الأنف بالكمام',
  // كيف نكتشف الأشياء بحاسة اللمس؟
  hand: 'اليد',
  'hand-hot': 'لمس الأشياء الساخنة',
  'hand-sharp': 'أشياء حادة',
  'hand-chemicals': 'مواد كيميائية',
  'hand-mitts': 'القفازات القماشية',
  // كيف نعرف طعم الأشياء؟
  tongue: 'اللسان',
  'tongue-cleaners': 'تذوق المنظفات',
  'tongue-scissors': 'وضع أشياء حادة على اللسان',
  'tongue-hot': 'طعام ساخن جدا',
  'tongue-mild': 'طعام معتدل الحرارة',
  // ماذا نأكل؟
  'kid-running': 'طفل نشيط',
  'kid-sick': 'طفل مريض',
  'kid-tired': 'طفل متعب',
  'kid-happy': 'طفل سعيد',
  // ما الأطعمة الصالحة للأكل؟
  'food-spoiled': 'طعام فاسد',
  'food-fresh': 'طعام طازج',
  'food-expired': 'تاريخ الصلاحية',
  'food-preserved': 'طعام محفوظ',
  'sick-nausea': 'الغثيان',
  'sick-stomach': 'ألم البطن',
  'sick-appetite': 'فقدان الشهية',
  // From the question bank
  'body-boy': 'جسم الإنسان',
  'bad-banana': 'موزة فاسدة',
  'bad-cheese': 'جبن فاسد',
  'bad-apple': 'تفاحة فاسدة',
  'ok-milk': 'حليب',
  'ok-eggs': 'بيض',
  'ok-chicken': 'دجاج',
} as const
export type PicId = keyof typeof PICS

/** Things drawn as pictures where the book shows a small icon: foods, sounds, smells, materials. */
export const THINGS = {
  // Sounds
  bell: ['🔔', 'جرس'],
  'bird-sing': ['🐦', 'عصفور'],
  'police-car': ['🚓', 'سيارة شرطة'],
  cat: ['🐱', 'قطة'],
  motorbike: ['🏍️', 'دراجة نارية'],
  megaphone: ['📢', 'مكبر صوت'],
  siren: ['🚨', 'صفارة إنذار'],
  music: ['🎵', 'نغمة هادئة'],
  flower: ['🌸', 'زهرة'],
  stone: ['🪨', 'حجر'],
  teddy: ['🧸', 'دب لعبة'],
  // Smells and the nose
  rose: ['🌹', 'رائحة الورد'],
  garbage: ['🗑️', 'رائحة القمامة'],
  smoke: ['🏭', 'رائحة الدخان'],
  mask: ['😷', 'كمام'],
  gloves: ['🧤', 'قفازات'],
  helmet: ['⛑️', 'خوذة'],
  glasses: ['🕶️', 'نظارة'],
  // Sight
  sun: ['☀️', 'الشمس'],
  tablet: ['📱', 'جهاز لوحي'],
  tv: ['📺', 'تلفاز'],
  tap: ['🚰', 'ماء نظيف'],
  // Touch
  feather: ['🪶', 'ريشة'],
  cactus: ['🌵', 'صبار'],
  sponge: ['🧽', 'إسفنجة'],
  wood: ['🪵', 'خشب'],
  ice: ['🧊', 'ثلج'],
  tea: ['🍵', 'شاي ساخن'],
  pencil: ['✏️', 'قلم'],
  book: ['📕', 'كتاب'],
  // Tastes and foods
  lemon: ['🍋', 'ليمون'],
  coffee: ['☕', 'قهوة'],
  salt: ['🧂', 'ملح'],
  banana: ['🍌', 'موز'],
  candy: ['🍬', 'حلوى'],
  donut: ['🍩', 'دونات'],
  olives: ['🫒', 'زيتون'],
  fries: ['🍟', 'بطاطا مقلية'],
  cheese: ['🧀', 'جبن'],
  orange: ['🍊', 'برتقال'],
  'ice-cream': ['🍦', 'آيس كريم'],
  chocolate: ['🍫', 'شوكولاتة'],
  cookie: ['🍪', 'بسكويت'],
  milk: ['🥛', 'حليب'],
  bread: ['🍞', 'خبز'],
  grapes: ['🍇', 'عنب'],
  apple: ['🍎', 'تفاح'],
  carrot: ['🥕', 'جزر'],
  broccoli: ['🥦', 'بروكلي'],
  fish: ['🐟', 'سمك'],
  burger: ['🍔', 'برغر'],
  soda: ['🥤', 'مشروب غازي'],
  lollipop: ['🍭', 'مصاصة'],
  cake: ['🍰', 'كيك'],
  can: ['🥫', 'معلبات'],
  lettuce: ['🥬', 'خس'],
  meat: ['🥩', 'لحم'],
  cucumber: ['🥒', 'خيار'],
  strawberry: ['🍓', 'فراولة'],
} as const satisfies Record<string, readonly [emoji: string, name: string]>
export type ThingId = keyof typeof THINGS

// ── Clip ids ──────────────────────────────────────────────────────────────
export const clip = {
  /** Maryam's spoken instruction for a question style: `ar/q/<format>-<n>`. */
  line: (format: Format, n = 0) => `ar/q/${format}-${n + 1}`,
  /** The question itself (or the ✓/✗ sentence). */
  prompt: (key: string) => `ar/p/${key.replace(':', '/')}`,
  /** A written choice, read while its tile lights up. */
  option: (id: string) => `ar/o/${id}`,
  /** A row of a numbers table, or a numbered sentence of a picture. */
  row: (id: string) => `ar/r/${id}`,
  /** The explanation after an answer. */
  fact: (id: FactId) => `ar/f/${id}`,
  /** A moment line both copies share. */
  ar: (group: ArGroup, n = 0) => `ar/ui/${group}-${n + 1}`,
  /** A line that speaks to the child, recorded for each copy. */
  you: (audience: Audience, group: YouGroup, n = 0) => `ar/ui/${audience}/${group}-${n + 1}`,
}

// ── Explanations ──────────────────────────────────────────────────────────
// `text` is the book's sentence, shown under the answer; `say` is how Maryam explains it.
export const FACTS = {
  // 1 · ما أجزاء جسم الإنسان؟
  'body-parts': {
    text: 'يتكون جسم الإنسان من أجزاء مختلفة: الرأس والذراعين والبطن والرجلين.',
    say: 'جسمنا أجزاء مختلفة: الراس، والذراعين، والبطن، والريلين.',
  },
  'body-places': {
    text: 'الرأس في أعلى الجسم، والبطن في وسطه، والرجلان في أسفله.',
    say: 'الراس فوق، والبطن في النص، والريلين تحت.',
  },
  // 2 · كيف نرى الأشياء؟
  'eye-sight': {
    text: 'العين هي العضو الخاص بحاسة البصر، تساعدنا على رؤية الأشياء من حولنا.',
    say: 'بالعين نشوف كل شي حولنا.',
  },
  'eye-care': {
    text: 'نحافظ على العين: نرتدي النظارة الشمسية، ونبتعد عن الشاشات، ونغسلها بالماء النظيف.',
    say: 'نحمي عيوننا: نلبس نظارة شمسية، ونبعد عن الشاشات، ونغسلها بماي نظيف.',
  },
  'eye-harm': {
    text: 'يضر العين: أشعة الشمس المباشرة، وفرك العينين، والاقتراب الشديد من الشاشات.',
    say: 'الشمس القوية، وفرك العيون، والقرب من الشاشة، كلها تضر العين.',
  },
  // 3 · كيف نسمع الأصوات؟
  'ear-hearing': {
    text: 'الأذن هي العضو الخاص بحاسة السمع، تمكننا من التعرف على الأصوات من حولنا.',
    say: 'بالأذن نسمع الأصوات اللي حولنا.',
  },
  'ear-care': {
    text: 'نحافظ على الأذن: نخفض صوت السماعات، وننظفها بمنديل رطب، ونتجنب الأصوات العالية.',
    say: 'نحمي الأذن: نوطي صوت السماعة، وننظفها بمنديل رطب، ونبعد عن الصوت العالي.',
  },
  'ear-harm': {
    text: 'يضر الأذن: الأصوات العالية، والسماعات لمدة طويلة، والعبث بها بأعواد الأذن.',
    say: 'الصوت العالي، والسماعات وايد، واللعب بالأذن، كلها تضرها.',
  },
  // 4 · كيف تساعدنا حاسة الشم؟
  'nose-smell': {
    text: 'الأنف هو العضو الخاص بحاسة الشم، يمكننا من التعرف على روائح الأشياء.',
    say: 'بالخشم نشم الروايح اللي حولنا.',
  },
  'nose-care': {
    text: 'نحافظ على الأنف: نتجنب الروائح الخطرة، وننظفه بالمناديل، ونغطيه من الدخان والغبار.',
    say: 'نحمي خشومنا: ما نشم الروايح الخطرة، وننظفه بمنديل، ونغطيه من الدخان والغبار.',
  },
  'nose-harm': {
    text: 'يضر الأنف: شم الروائح الخطرة، والتعرض للغبار ودخان السيارات، وعدم تنظيفه.',
    say: 'الروايح الخطرة، والغبار، ودخان السيارات، كلها تضر الخشم.',
  },
  smells: {
    text: 'رائحة الزهور جميلة، ورائحة القمامة والدخان مزعجة.',
    say: 'ريحة الورد حلوة، أما ريحة الزبالة والدخان فتضايق.',
  },
  // 5 · كيف نكتشف الأشياء بحاسة اللمس؟
  'hand-touch': {
    text: 'اليد هي العضو الخاص بحاسة اللمس، تساعدنا على معرفة ملمس الأشياء.',
    say: 'باليد نلمس الأشياء ونعرف ملمسها.',
  },
  textures: {
    text: 'ملمس الأشياء مختلف: الريشة ناعمة، والحجر قاس، والإسفنجة طرية، والصبار خشن.',
    say: 'الريشة ناعمة، والحجر قاسي، والإسفنجة طرية، والصبار خشن.',
  },
  'hand-care': {
    text: 'نحافظ على اليد: نلبس القفازات عند لمس الساخن، ونتجنب المواد الخطرة والأشياء الحادة.',
    say: 'نحمي ايدينا: نلبس قفازات للحار، ونبعد عن المنظفات والأشياء الحادة.',
  },
  // 6 · كيف نعرف طعم الأشياء؟
  'tongue-taste': {
    text: 'اللسان هو العضو الخاص بحاسة التذوق، يمكننا من التعرف على طعم الأشياء.',
    say: 'باللسان نعرف طعم الأكل.',
  },
  tastes: {
    text: 'مذاق الأشياء مختلف: الليمون حامض، والملح مالح، والموز حلو، والقهوة مرة.',
    say: 'الليمون حامض، والملح مالح، والموز حلو، والقهوة مرة.',
  },
  'tongue-care': {
    text: 'نحافظ على اللسان: نأكل طعاما معتدل الحرارة، ونتجنب الأشياء الحادة والخطرة.',
    say: 'نحمي لساننا: ناكل أكل مو حار وايد، وما نحط عليه أشياء حادة، وما نذوق المنظفات.',
  },
  'new-food': {
    text: 'عند تجربة طعام جديد نتذوقه بحذر أولا.',
    say: 'الأكل اليديد نذوقه شوي شوي أول.',
  },
  // 7 · ماذا نأكل؟
  healthy: {
    text: 'الفواكه والخضار والحليب والخبز والسمك من الأطعمة الصحية.',
    say: 'الفواكه، والخضار، والحليب، والخبز، والسمك، كلها أكل صحي.',
  },
  unhealthy: {
    text: 'الحلويات والمشروبات الغازية والوجبات السريعة أطعمة غير صحية.',
    say: 'الحلاوة، والمشروبات الغازية، والأكل السريع، مو صحية.',
  },
  'healthy-helps': {
    text: 'الطعام الصحي يساعدنا على النمو السليم، ويعطينا الحركة والنشاط.',
    say: 'الأكل الصحي يكبرنا صح، ويعطينا نشاط وحركة.',
  },
  'unhealthy-sick': {
    text: 'كثرة تناول الأطعمة غير الصحية تسبب الأمراض والتعب.',
    say: 'إذا كثرنا من الأكل غير الصحي، نمرض ونتعب.',
  },
  // 8 · ما الأطعمة الصالحة للأكل؟
  'edible-kinds': {
    text: 'الأطعمة الصالحة للأكل: طازجة تحتاج للتبريد، ومحفوظة لا تحتاج للتبريد.',
    say: 'الأكل الصالح نوعين: طازج يبيله ثلاجة، ومحفوظ ما يبيله ثلاجة.',
  },
  inedible: {
    text: 'الأطعمة غير الصالحة للأكل: فاسدة بها عفن، أو منتهية الصلاحية.',
    say: 'الأكل الخربان فيه عفن، أو خلص تاريخه، وما ناكله.',
  },
  'spoiled-sick': {
    text: 'تناول الطعام الفاسد يسبب المرض: آلام البطن، والغثيان، والحمى، وفقدان الشهية.',
    say: 'الأكل الخربان يمرضنا: يعور البطن، ونستفرغ، ونصخن.',
  },
  fridge: {
    text: 'نحافظ على الأطعمة الطازجة بالتبريد كي لا تفسد بسرعة.',
    say: 'الأكل الطازج نحطه بالثلاجة عشان ما يخرب بسرعة.',
  },
} as const satisfies Record<string, { text: string; say: string }>

export type FactId = keyof typeof FACTS

/**
 * Whether Maryam reads the explanations. The voice credits of 1 December 2026 covered the questions,
 * choices and rows of this test; the explanations are recorded after the credits renew (2 December),
 * and until then they are shown on screen only.
 */
export const FACTS_SPOKEN = false

// ── Topics ────────────────────────────────────────────────────────────────
export interface Topic {
  id: TopicId
  title: string
  /** The lesson's place in the chapter, shown on its card like the book's page corner. */
  field: string
  pages: string
  art: ArtRef[]
}

export const TOPICS: Topic[] = [
  { id: 'body', title: 'ما أجزاء جسم الإنسان؟', field: 'الدرس الأول', pages: 'صفحة ٣٢ – ٣٤', art: ['pic:body-boy'] },
  { id: 'sight', title: 'كيف نرى الأشياء؟', field: 'الدرس الثاني', pages: 'صفحة ٣٥ – ٣٨', art: ['pic:eye'] },
  { id: 'hearing', title: 'كيف نسمع الأصوات؟', field: 'الدرس الثالث', pages: 'صفحة ٣٩ – ٤٢', art: ['pic:ear'] },
  { id: 'smell', title: 'كيف تساعدنا حاسة الشم؟', field: 'الدرس الرابع', pages: 'صفحة ٤٣ – ٤٦', art: ['pic:nose'] },
  { id: 'touch', title: 'كيف نكتشف الأشياء بحاسة اللمس؟', field: 'الدرس الخامس', pages: 'صفحة ٤٧ – ٥١', art: ['pic:hand'] },
  { id: 'taste', title: 'كيف نعرف طعم الأشياء؟', field: 'الدرس السادس', pages: 'صفحة ٥٢ – ٥٦', art: ['pic:tongue'] },
  { id: 'eating', title: 'ماذا نأكل؟', field: 'الدرس السابع', pages: 'صفحة ٥٧ – ٦٠', art: ['🍎', '🥦'] },
  { id: 'edible', title: 'ما الأطعمة الصالحة للأكل؟', field: 'الدرس الثامن', pages: 'صفحة ٦١ – ٦٤', art: ['pic:food-fresh'] },
]

// ── The paper's instruction lines ─────────────────────────────────────────
// As printed in the Ministry's question bank and the book's evaluations.
export const INSTRUCTIONS: Record<Format, string> = {
  tick: 'اختر الإجابة الصحيحة علميا بوضع علامة (✓) في المربع المقابل لها:',
  tf: 'ضع علامة (✓) للعبارة الصحيحة، وعلامة (✗) للعبارة غير الصحيحة:',
  choose: 'أجب عن المطلوب فيما يلي:',
  word: 'حوط الكلمة التي تعبر عن استنتاجك:',
  sort: 'افرز النفايات في صناديق الفرز حسب ما هو مكتوب على كل صندوق:',
  table: 'اختر الصورة من المجموعة (ب) واكتب رقمها أمام ما يناسبها من العبارات في المجموعة (أ):',
  homes: 'صنف الحيوانات التالية بوضع الرقم المناسب للمأوى الذي تعيش فيه:',
  number: 'ضع الرقم المناسب على الصورة:',
  scene: 'اكتشف الخطأ في الصورة التالية وضع حوله (○):',
  color: 'لون الكائنات الحية التي تعيش على اليابسة باللون البرتقالي، والكائنات الحية التي تعيش في الماء باللون الأزرق:',
  cross: 'ضع (✗) على الصور التي تمثل الأضرار التي تحدث للكائنات الحية بسبب السلوكيات الخاطئة:',
  circle: 'حوط الصور التي تبين بعض طرق الحفاظ على أماكن عيش الكائنات الحية:',
}

/**
 * How Maryam says each instruction: several ways for every style, so the child hears it afresh.
 * Each is an image, a tip, a challenge or a question, and none speaks to a girl or a boy.
 */
export const ASK_LINES = {
  tick: [
    'نختار الجواب الصح… ونحط علامة صح بالمربع اللي جنبه.',
    'أي وحدة الصح؟ مربعها ياخذ علامة صح.',
    'نطالع الخيارات كلها زين… وبعدين نختار.',
  ],
  tf: [
    'نسمع الجملة… إذا صح نحط صح، وإذا غلط نحط خطأ.',
    'هالكلام صح ولا غلط؟ نفكر شوي قبل لا نجاوب.',
    'جملة وحدة… ونحكم عليها: صح ولا خطأ؟',
  ],
  choose: [
    'نطالع الصورة… ونختار الجواب المناسب.',
    'شنو الجواب الصح حسب الصورة؟',
    'نسمع السؤال زين ونختار من الدواير.',
  ],
  word: [
    'بين القوسين كلمتين، نحط دائرة على الكلمة الصح.',
    'أي كلمة تكمل الجملة صح؟ نحط عليها دائرة.',
    'خلنا نلقى الكلمة اللي تناسب الجملة.',
  ],
  sort: [
    'كل نوع نفايات له صندوق… وين نحط هذا؟',
    'نطالع اللي مكتوب على الصناديق… ونختار الصندوق الصح.',
    'نحط الورق بصندوق، والبلاستيك بصندوق، والأكل بصندوق.',
  ],
  table: [
    'كل جملة لها صورة… ندور رقمها ونكتبه جدامها.',
    'نسمع الجملة اللي بالجدول… ونختار رقم الصورة اللي تناسبها.',
    'الجدول يبي أرقام… كل جملة ورقم صورتها.',
  ],
  homes: [
    'كل حيوان له بيت… نحط رقم الحيوان على مأواه.',
    'وين يسكن كل حيوان؟ نكتب رقمه تحت بيته.',
    'نرجع كل حيوان لمأواه… بالأرقام.',
  ],
  number: [
    'في الصورة دواير فاضية… نحط في كل وحدة رقمها.',
    'نسمع الجملة… ونحط رقمها في مكانه بالصورة.',
    'ثلاثة أرقام، وثلاثة أماكن في الصورة.',
  ],
  scene: [
    'نطالع الصورة كلها زين، ونحط دائرة على اللي نلقاه.',
    'عيون مفتحة! ندور في الصورة ونحط دائرة.',
    'الصورة كبيرة، وكل ما نلقى وحدة نحط عليها دائرة.',
  ],
  color: [
    'وقت التلوين! اللي يعيش على اليابسة برتقالي… واللي يعيش في الماي أزرق.',
    'البرتقالي لليابسة… والأزرق للماي. يلا نلون!',
    'نلون كل كائن حي حسب مكانه… البرتقالي لليابسة، والأزرق للماي.',
  ],
  cross: [
    'نحط علامة خطأ على الصور اللي فيها ضرر.',
    'وين الضرر؟ صورته تاخذ علامة خطأ.',
    'نطالع كل صورة… إذا فيها ضرر نحط عليها خطأ.',
  ],
  circle: [
    'يمكن أكثر من صورة صح، نحط دائرة عليهم كلهم.',
    'ندور على كل الصور اللي يبيها السؤال، ونحط عليها دائرة.',
    'نحط دائرة على الصور الصح، وبعدين نضغط تحقق.',
  ],
} as const satisfies Record<Format, readonly string[]>

/** The text shown for a spoken line: the pauses («…») become commas. */
export function shown(text: string): string {
  return text.replace(/\s*…\s*/g, '، ').replace(/[،\s]+$/, '').trim()
}

// ── Questions ─────────────────────────────────────────────────────────────
export interface Option {
  id: string
  art: ArtRef
  label: string
  /** Printed under a picture, as the paper names some of its pictures. */
  caption?: string
  /** Read while the tile lights up (written choices only). */
  clip?: string
}

/** One line of a numbers table or a sorting board: it takes the number of `answer`. */
export interface Row {
  id: string
  /** A sentence (group (أ) of a table, a numbered sentence of a picture)… */
  text?: string
  /** …or a picture (a home waiting for its animal's number). */
  art?: ArtRef
  clip?: string
  answer: string
}

/** A place in a picture that can be circled or numbered: a box in percent of the picture. */
export interface Spot {
  id: string
  label: string
  box: [number, number, number, number]
}

export interface Scene {
  pic: PicId
  spots: Spot[]
  /** The spots to circle. */
  good: string[]
  /** Enough to circle when the picture holds many (any three of its harms); otherwise all of them. */
  need?: number
}

/** A circling in a picture is right when nothing wrong is circled and enough right things are. */
export function sceneCorrect(scene: Scene, picked: readonly string[]): boolean {
  const good = picked.filter((id) => scene.good.includes(id))
  return good.length === picked.length && good.length >= (scene.need ?? scene.good.length)
}

/** A question about one picture, drawn afresh every round. */
export interface Subject {
  picture: ArtRef
  answer: string
  fact: FactId
}

/** New pictures for every round: one right answer from `right`, and `count` wrong ones. */
export interface Draw {
  right: Option[]
  wrong: Option[]
  count: number
  fact?: (right: Option) => FactId
}

/** New pictures for every round: `goodCount` from `good` and `badCount` from `bad`. */
export interface PictureDraw {
  good: Option[]
  bad: Option[]
  goodCount: number
  badCount: number
}

/** New rows for every round: `rows` pairs, and keys for them plus `extra` that fit none. */
export interface RowDraw {
  pairs: { row: Row; key: Option }[]
  rows: number
  extra: Option[]
  extraCount: number
}

export interface Question {
  key: string
  topic: TopicId
  kind: QuestionKind
  format: Format
  /** The paper's instruction line. */
  instruction: string
  /** The question itself, when there is more than the instruction. */
  prompt: string
  /** A picture beside the question («الحيوانات التي يمكن أن تعيش في هذا المأوى»). */
  picture?: ArtRef
  /** A small picture inside a ✓/✗ sentence, as the Ministry's bank draws one. */
  inline?: ArtRef
  /** «حوط الكلمة»: the sentence around the two words in brackets. */
  word?: { before: string; after: string }
  /** Spoken: Maryam's instruction line, then the question. */
  ask: string[]
  /** The instruction line said this time, shown under the paper's line. */
  help: string
  /** pick: the choices · circle and color: the pictures · rows: the numbered keys. */
  options: Option[]
  /** «صح» before «خطأ», the bins in the paper's order. */
  fixedOrder?: boolean
  /** pick: the right option. */
  answer: string
  /** circle: the pictures to mark · color: the pictures that live on land. */
  good: string[]
  /** circle: a pen ring, or the paper's ✗. */
  marks?: 'ring' | 'cross'
  rows: Row[]
  scene?: Scene
  fact: FactId
  draw?: Draw
  pictureDraw?: PictureDraw
  rowDraw?: RowDraw
  subjects?: Subject[]
  difficulty: number
  skills: string[]
}

const d = (difficulty: number) => difficulty

function base(topic: TopicId, slug: string, kind: QuestionKind, format: Format, prompt: string, say: string | null, fact: FactId, difficulty: number, skill: string) {
  const key = `${topic}:${format}-${slug}`
  const ask = [clip.line(format), ...(say ? [clip.prompt(key)] : [])]
  return {
    key,
    topic,
    kind,
    format,
    instruction: INSTRUCTIONS[format],
    prompt,
    ask,
    help: shown(ASK_LINES[format][0]),
    options: [] as Option[],
    answer: '',
    good: [] as string[],
    rows: [] as Row[],
    fact,
    difficulty,
    skills: [topic, `format_${format}`, skill],
  }
}

const YES: Option = { id: 'yes', art: 'tf:yes', label: 'صح' }
const NO: Option = { id: 'no', art: 'tf:no', label: 'خطأ' }

const pic = (id: PicId, caption = false): Option => ({ id, art: `pic:${id}`, label: PICS[id], ...(caption ? { caption: PICS[id] } : {}) })
/** A picture from the book, or a small object drawn as a picture. */
type Shown = PicId | ThingId
const isThing = (id: Shown): id is ThingId => id in THINGS
const thing = (id: ThingId): Option => ({ id, art: THINGS[id][0], label: THINGS[id][1] })
const opt = (id: Shown): Option => (isThing(id) ? thing(id) : pic(id))
const opts = (ids: Shown[]) => ids.map(opt)

/** A written choice with its spoken form (Kuwaiti, when the book's word is said differently). */
type Said = [text: string, say: string] | string
const textOf = (item: Said) => (typeof item === 'string' ? item : item[0])
const sayOf = (item: Said) => (typeof item === 'string' ? item : item[1])

/** Every spoken text, by clip id: questions, choices and rows add theirs here as they are built. */
const SPOKEN = new Map<string, string>()

function speak(id: string, text: string): string {
  const known = SPOKEN.get(id)
  if (known !== undefined && known !== text) throw new Error(`Clip ${id} is used for "${known}" and "${text}".`)
  SPOKEN.set(id, text)
  return id
}

function said(question: ReturnType<typeof base>, say: string | null) {
  if (say) speak(clip.prompt(question.key), say)
  return question
}

function written(prefix: string, items: Said[]): Option[] {
  return items.map((item, n) => {
    const id = `${prefix}-${n + 1}`
    return { id: `o${n + 1}`, art: `txt:${textOf(item)}`, label: textOf(item), clip: speak(clip.option(id), sayOf(item)) }
  })
}

/** «اختر… بوضع علامة (✓) في المربع»: one right picture among others, drawn afresh every round. */
function tick(topic: TopicId, slug: string, prompt: string, say: string, right: Shown[], wrong: Shown[], count: number, fact: FactId | ((right: Option) => FactId), difficulty: number, skill: string): Question {
  const draw: Draw = { right: opts(right), wrong: opts(wrong), count, ...(typeof fact === 'function' ? { fact } : {}) }
  const first = typeof fact === 'function' ? fact(draw.right[0]!) : fact
  return withDraw(said(base(topic, slug, 'pick', 'tick', prompt, say, first, difficulty, skill), say), draw)
}

/** One question asked about a picture that changes every round; the choices stay. */
function about(topic: TopicId, slug: string, format: Format, prompt: string, say: string, options: Option[], subjects: Subject[], difficulty: number, skill: string, fixedOrder = false): Question {
  const first = subjects[0]!
  const question = said(base(topic, slug, 'pick', format, prompt, say, first.fact, difficulty, skill), say)
  return { ...question, picture: first.picture, options, answer: first.answer, subjects, ...(fixedOrder ? { fixedOrder } : {}) }
}

/** «ضع علامة (✓) للعبارة الصحيحة، وعلامة (✗) للعبارة غير الصحيحة». */
function tf(topic: TopicId, slug: string, sentence: string, say: string, truth: boolean, fact: FactId, difficulty: number, inline?: PicId): Question {
  return {
    ...said(base(topic, slug, 'pick', 'tf', sentence, say, fact, difficulty, 'statement'), say),
    ...(inline ? { inline: `pic:${inline}` } : {}),
    options: [YES, NO],
    fixedOrder: true,
    answer: truth ? 'yes' : 'no',
  }
}

/** «أجب عن المطلوب»: a picture and written choices in circles; the first choice is right. */
function choose(topic: TopicId, slug: string, prompt: string, say: string, picture: PicId, right: Said, wrong: Said[], fact: FactId, difficulty: number, skill: string): Question {
  const question = said(base(topic, slug, 'pick', 'choose', prompt, say, fact, difficulty, skill), say)
  const options = written(`${topic}-${slug}`, [right, ...wrong])
  return { ...question, picture: `pic:${picture}`, options, answer: options[0]!.id }
}

/** «حوط الكلمة التي تعبر عن استنتاجك»: the sentence is said with both words. */
function word(topic: TopicId, slug: string, before: string, after: string, right: Said, wrong: Said, say: string, fact: FactId, difficulty: number, skill: string, rightFirst = true): Question {
  const question = said(base(topic, slug, 'pick', 'word', '', say, fact, difficulty, skill), say)
  const pair = rightFirst ? [right, wrong] : [wrong, right]
  const options = pair.map((item, n) => ({ id: `o${n + 1}`, art: `txt:${textOf(item)}`, label: textOf(item) }))
  return { ...question, word: { before, after }, options, fixedOrder: true, answer: options[rightFirst ? 0 : 1]!.id }
}

/** «ضع (✗) على الصور…» or «حوط الصور…»: every right picture is marked, and nothing else. */
function marks(topic: TopicId, slug: string, format: 'cross' | 'circle', prompt: string, say: string | null, good: Shown[], bad: Shown[], goodCount: number, badCount: number, fact: FactId, difficulty: number, skill: string, instruction?: string): Question {
  const pictureDraw: PictureDraw = { good: opts(good), bad: opts(bad), goodCount, badCount }
  const question = said(base(topic, slug, 'circle', format, prompt, say, fact, difficulty, skill), say)
  return withPictures({ ...question, ...(instruction ? { instruction } : {}), marks: format === 'cross' ? 'cross' : 'ring' }, pictureDraw)
}

/** The Ministry's table: sentences in group (أ), numbered pictures in group (ب). */
function table(topic: TopicId, slug: string, pairs: [sentence: Said, answer: Shown][], extra: Shown[], rows: number, fact: FactId, difficulty: number, skill: string, instruction?: string): Question {
  const rowDraw: RowDraw = {
    pairs: pairs.map(([sentence, answer], n) => {
      const id = `${topic}-${slug}-${n + 1}`
      return { row: { id: `r${n + 1}`, text: textOf(sentence), clip: speak(clip.row(id), sayOf(sentence)), answer }, key: opt(answer) }
    }),
    rows,
    extra: opts(extra),
    extraCount: 1,
  }
  const question = base(topic, slug, 'rows', 'table', '', null, fact, difficulty, skill)
  return withRows(instruction ? { ...question, instruction } : question, rowDraw)
}

/** A big picture to circle in: the spots in `good` are circled, and nothing else. */
function sceneQ(topic: TopicId, slug: string, prompt: string, say: string, scene: Scene, fact: FactId, difficulty: number, skill: string, instruction?: string): Question {
  const question = said(base(topic, slug, 'scene', 'scene', prompt, say, fact, difficulty, skill), say)
  return { ...question, ...(instruction ? { instruction } : {}), scene, good: scene.good }
}

/** «ضع الرقم المناسب على الصورة»: numbered sentences, each placed on its spot. */
function numberQ(topic: TopicId, slug: string, scene: Scene, rows: [sentence: Said, spot: string][], fact: FactId, difficulty: number, skill: string, instruction?: string): Question {
  const question = base(topic, slug, 'scene', 'number', '', null, fact, difficulty, skill)
  return {
    ...question,
    ...(instruction ? { instruction } : {}),
    scene,
    rows: rows.map(([sentence, spot], n) => ({ id: `r${n + 1}`, text: textOf(sentence), clip: speak(clip.row(`${topic}-${slug}-${n + 1}`), sayOf(sentence)), answer: spot })),
  }
}

function withDraw(question: ReturnType<typeof base>, draw: Draw): Question {
  const right = draw.right[0]!
  return { ...question, options: [right, ...draw.wrong.slice(0, draw.count)], answer: right.id, draw }
}

function withPictures(question: ReturnType<typeof base> & { marks?: 'ring' | 'cross'; instruction?: string }, pictureDraw: PictureDraw): Question {
  const good = pictureDraw.good.slice(0, pictureDraw.goodCount)
  const bad = pictureDraw.bad.slice(0, pictureDraw.badCount)
  return { ...question, options: [...good, ...bad], good: good.map((option) => option.id), pictureDraw }
}

function withRows(question: ReturnType<typeof base>, rowDraw: RowDraw): Question {
  const chosen = rowDraw.pairs.slice(0, rowDraw.rows)
  return { ...question, rows: chosen.map((pair) => pair.row), options: [...chosen.map((pair) => pair.key), ...spareKeys(rowDraw, chosen).slice(0, rowDraw.extraCount)], rowDraw }
}

/** Pictures that answer none of the chosen rows: the draw's extras, then the other pairs' keys. */
function spareKeys(rowDraw: RowDraw, chosen: RowDraw['pairs']): Option[] {
  const used = new Set(chosen.map((pair) => pair.key.id))
  return [...rowDraw.extra, ...rowDraw.pairs.map((pair) => pair.key).filter((key) => !used.has(key.id))]
}

// ── The pictures to draw from ─────────────────────────────────────────────
const ORGANS: PicId[] = ['eye', 'ear', 'nose', 'hand', 'tongue']
const others = (organ: PicId) => ORGANS.filter((id) => id !== organ)

const EYE_GOOD: PicId[] = ['eye-sunglasses', 'eye-far-tv', 'eye-wash']
const EYE_BAD: PicId[] = ['eye-rub', 'eye-screen', 'eye-tablet', 'eye-sun']
const EAR_GOOD: PicId[] = ['ear-low', 'ear-tissue', 'ear-bird']
const EAR_BAD: PicId[] = ['ear-cotton', 'ear-headphones', 'ear-loud']
const NOSE_GOOD: PicId[] = ['nose-tissue', 'nose-mask', 'nose-wash']
const NOSE_BAD: PicId[] = ['nose-spray', 'nose-dust', 'nose-dirty']
const HAND_BAD: PicId[] = ['hand-hot', 'hand-sharp', 'hand-chemicals']
const TONGUE_BAD: PicId[] = ['tongue-hot', 'tongue-scissors', 'tongue-cleaners']
/** Good habits from the other lessons, to stand beside a lesson's harms. */
const CARING: PicId[] = ['hand-mitts', 'tongue-mild', 'eye-wash', 'nose-tissue', 'ear-low']

const HEALTHY: ThingId[] = ['apple', 'carrot', 'broccoli', 'fish', 'milk', 'bread', 'grapes']
const UNHEALTHY: ThingId[] = ['soda', 'donut', 'fries', 'lollipop', 'burger', 'chocolate', 'candy', 'cake']

// ── The body drawing (the question bank, page 39), spots in percent of the picture ──
const BODY: Scene = {
  pic: 'body-boy',
  spots: [
    { id: 'head', label: 'الرأس', box: [27, 0, 67, 37] },
    { id: 'arm', label: 'الذراع', box: [1, 37, 34, 57] },
    { id: 'arm-2', label: 'الذراع الأخرى', box: [61, 37, 95, 57] },
    { id: 'belly', label: 'البطن', box: [35, 40, 61, 68] },
    { id: 'leg', label: 'الرجل', box: [29, 68, 68, 99] },
  ],
  good: [],
}
const bodyCircling = (good: string[]): Scene => ({ ...BODY, good })

export const QUESTIONS: Question[] = [
  // 1. ما أجزاء جسم الإنسان؟ (pages 32–34) ───────────────────────────────────
  sceneQ('body', 'head', 'حدد على الرسم الرأس بوضع (○) حوله.', 'وين الراس؟ نحط عليه دائرة.', bodyCircling(['head']), 'body-places', d(10), 'body_parts', 'حدد على الرسم الجزء المطلوب بوضع (○) حوله:'),
  sceneQ('body', 'legs', 'حدد على الرسم الرجلين بوضع (○) حولهما.', 'وين الريلين؟ نحط عليهم دائرة.', bodyCircling(['leg']), 'body-places', d(15), 'body_parts', 'حدد على الرسم الجزء المطلوب بوضع (○) حوله:'),
  sceneQ('body', 'arms', 'حدد على الرسم الذراعين بوضع (○) حولهما.', 'وين الذراعين؟ نحط دائرة على الثنين.', bodyCircling(['arm', 'arm-2']), 'body-places', d(20), 'body_parts', 'حدد على الرسم الجزء المطلوب بوضع (○) حوله:'),
  numberQ('body', 'labels', BODY, [[['الرأس', 'رقم واحد، الراس.'], 'head'], [['الذراع', 'رقم اثنين، الذراع.'], 'arm'], [['الرجل', 'رقم ثلاثة، الريل.'], 'leg']], 'body-parts', d(25), 'body_parts', 'ضع البيانات على الرسم بوضع الرقم المناسب:'),
  numberQ('body', 'labels-belly', BODY, [[['البطن', 'رقم واحد، البطن.'], 'belly'], [['الرأس', 'رقم اثنين، الراس.'], 'head'], [['الذراع', 'رقم ثلاثة، الذراع.'], 'arm']], 'body-parts', d(25), 'body_parts', 'ضع البيانات على الرسم بوضع الرقم المناسب:'),
  choose('body', 'top', 'أي جزء في أعلى جسم الإنسان؟', 'أي جزء فوق في جسمنا؟', 'body-boy', ['الرأس', 'الراس'], ['البطن', ['الرجل', 'الريل']], 'body-places', d(15), 'body_parts'),
  word('body', 'different', 'يتكون جسم الإنسان من أجزاء', '.', 'مختلفة', 'متشابهة', 'جسم الإنسان أجزاء متشابهة؟ ولا مختلفة؟', 'body-parts', d(20), 'body_parts', false),
  tf('body', 'different', 'يتكون جسم الإنسان من أجزاء مختلفة.', 'جسم الإنسان أجزاء مختلفة.', true, 'body-parts', d(10)),
  tf('body', 'similar', 'يتكون جسم الإنسان من أجزاء متشابهة.', 'جسم الإنسان أجزاء كلها نفس الشي.', false, 'body-parts', d(20)),
  tf('body', 'head-bottom', 'يقع الرأس في أسفل جسم الإنسان.', 'الراس تحت في جسمنا.', false, 'body-places', d(15)),
  tf('body', 'belly-middle', 'يقع البطن في وسط جسم الإنسان.', 'البطن في نص جسمنا.', true, 'body-places', d(20)),
  tf('body', 'only-two', 'أجزاء جسم الإنسان ذراع ورجل فقط.', 'جسمنا بس ذراع وريل.', false, 'body-parts', d(25)),

  // 2. كيف نرى الأشياء؟ (pages 35–38) ────────────────────────────────────────
  tick('sight', 'organ', 'العضو الخاص بحاسة البصر:', 'أي عضو نشوف فيه؟', ['eye'], others('eye'), 3, 'eye-sight', d(10), 'sense_organ'),
  tick('sight', 'good', 'السلوك الصحيح للمحافظة على العين:', 'أي سلوك يحمي العين؟', EYE_GOOD, EYE_BAD, 3, 'eye-care', d(20), 'sense_care'),
  tick('sight', 'harm', 'سلوك يضر العين:', 'أي سلوك يضر العين؟', EYE_BAD, EYE_GOOD, 2, 'eye-harm', d(20), 'sense_harm'),
  marks('sight', 'harms', 'circle', 'حدد الأشياء التي تضر بحاسة البصر.', 'شنو اللي يضر العين؟ نحط دائرة عليه.', ['sun', 'tablet', 'tv'], ['glasses', 'tap'], 2, 2, 'eye-harm', d(25), 'sense_harm', 'حدد الأشياء التي تضر بحاسة البصر وذلك بوضع (○) حولها:'),
  word('sight', 'sense', 'نرى الأشياء حولنا عن طريق حاسة', '.', 'البصر', 'السمع', 'نشوف الأشياء بحاسة السمع؟ ولا البصر؟', 'eye-sight', d(15), 'sense_organ', false),
  word('sight', 'screens', 'الاقتراب من الشاشات من السلوكيات التي', 'العين.', 'تضر', 'تنفع', 'القرب من الشاشات يضر العين؟ ولا ينفعها؟', 'eye-harm', d(20), 'sense_harm'),
  tf('sight', 'eye-organ', 'العين هي العضو الخاص بحاسة البصر.', 'العين هي عضو البصر.', true, 'eye-sight', d(10)),
  tf('sight', 'see-nose', 'نرى الأشياء من حولنا بواسطة الأنف.', 'نشوف الأشياء بالخشم.', false, 'eye-sight', d(15)),
  tf('sight', 'mouth', 'العضو المسؤول عن حاسة البصر هو الفم.', 'نشوف بالفم.', false, 'eye-sight', d(15)),
  tf('sight', 'sunglasses', 'من طرق المحافظة على العين ارتداء النظارة الشمسية.', 'النظارة الشمسية تحمي العين.', true, 'eye-care', d(15)),
  tf('sight', 'tablet-close', 'يجب أن يكون الجهاز اللوحي قريبا جدا من العين.', 'لازم الآيباد يكون لاصق بعيوننا.', false, 'eye-harm', d(20)),

  // 3. كيف نسمع الأصوات؟ (pages 39–42) ───────────────────────────────────────
  tick('hearing', 'organ', 'العضو الخاص بحاسة السمع:', 'أي عضو نسمع فيه؟', ['ear'], others('ear'), 3, 'ear-hearing', d(10), 'sense_organ'),
  tick('hearing', 'harm', 'السلوك الذي قد يسبب الضرر للأذن:', 'أي سلوك يضر الأذن؟', EAR_BAD, EAR_GOOD, 2, 'ear-harm', d(20), 'sense_harm'),
  tick('hearing', 'good', 'السلوك الصحيح للمحافظة على الأذن:', 'أي سلوك يحمي الأذن؟', EAR_GOOD, EAR_BAD, 2, 'ear-care', d(20), 'sense_care'),
  tick('hearing', 'makes-sound', 'شيء نسمع صوته:', 'أي شي نسمع صوته؟', ['bell', 'bird-sing', 'police-car', 'cat'], ['flower', 'stone', 'teddy'], 2, 'ear-hearing', d(15), 'sense_use'),
  marks('hearing', 'loud', 'circle', 'حوط الصوت الذي يزعج حاسة السمع.', 'أي صوت يزعج الأذن؟ نحط عليه دائرة.', ['motorbike', 'megaphone', 'siren'], ['bird-sing', 'music', 'cat'], 2, 2, 'ear-harm', d(25), 'sense_harm', 'حوط الصوت الذي يزعج حاسة السمع في الصور التالية:'),
  choose('hearing', 'headphones', 'ماذا تفعل لتحافظ على أذنيك عند استخدام السماعات؟', 'وقت السماعات، شنو نسوي عشان نحمي الأذن؟', 'ear-headphones', ['أستخدم صوتا معتدلا', 'نخلي الصوت واطي'], [['أرفع الصوت كثيرا', 'نعلي الصوت وايد'], ['أستخدمها طوال اليوم', 'نلبسها طول اليوم']], 'ear-care', d(25), 'sense_care'),
  word('hearing', 'organ', 'العضو المسؤول عن حاسة السمع يسمى', '.', 'الأذن', 'العين', 'عضو السمع اسمه العين؟ ولا الأذن؟', 'ear-hearing', d(10), 'sense_organ', false),
  tf('hearing', 'ear-organ', 'الأذن هي العضو الخاص بحاسة السمع.', 'الأذن هي عضو السمع.', true, 'ear-hearing', d(10)),
  tf('hearing', 'hear-eye', 'نسمع الأشياء من حولنا بواسطة العين.', 'نسمع الأصوات بالعين.', false, 'ear-hearing', d(15)),
  tf('hearing', 'loud', 'سماع الأصوات العالية من السلوكيات التي تضر الأذن.', 'الصوت العالي يضر الأذن.', true, 'ear-harm', d(15)),
  tf('hearing', 'tissue', 'من طرق المحافظة على الأذن تنظيفها بمنديل.', 'ننظف الأذن بمنديل.', true, 'ear-care', d(20)),
  tf('hearing', 'smell-sounds', 'نتعرف على أصوات الأشياء حولنا عن طريق حاسة الشم.', 'نعرف الأصوات بحاسة الشم.', false, 'ear-hearing', d(20)),

  // 4. كيف تساعدنا حاسة الشم؟ (pages 43–46) ─────────────────────────────────
  tick('smell', 'organ', 'العضو الخاص بحاسة الشم:', 'أي عضو نشم فيه؟', ['nose'], others('nose'), 3, 'nose-smell', d(10), 'sense_organ'),
  tick('smell', 'harm', 'سلوك يضر الأنف:', 'أي سلوك يضر الخشم؟', NOSE_BAD, NOSE_GOOD, 2, 'nose-harm', d(20), 'sense_harm'),
  tick('smell', 'good', 'سلوك يحافظ على الأنف:', 'أي سلوك يحمي الخشم؟', NOSE_GOOD, NOSE_BAD, 2, 'nose-care', d(20), 'sense_care'),
  tick('smell', 'mask', 'شيء يساعدنا في المحافظة على حاسة الشم:', 'شنو يحمي الخشم من الغبار؟', ['mask'], ['gloves', 'helmet', 'glasses'], 3, 'nose-care', d(20), 'sense_care'),
  tick('smell', 'nice', 'أي من هذه الروائح جميلة؟', 'أي ريحة حلوة؟', ['rose'], ['garbage', 'smoke'], 2, 'smells', d(10), 'sense_use'),
  word('smell', 'sense', 'نتعرف على روائح الأشياء حولنا عن طريق حاسة', '.', 'الشم', 'السمع', 'نعرف الروايح بحاسة الشم؟ ولا السمع؟', 'nose-smell', d(15), 'sense_organ'),
  word('smell', 'smoke', 'شم دخان السيارات من السلوكيات التي', 'الأنف.', 'تضر', 'تنفع', 'دخان السيارات يضر الخشم؟ ولا ينفعه؟', 'nose-harm', d(20), 'sense_harm'),
  tf('smell', 'nose-hearing', 'الأنف هو العضو الخاص بحاسة السمع.', 'الخشم هو عضو السمع.', false, 'nose-smell', d(15)),
  tf('smell', 'smell-nose', 'نشم الأشياء من حولنا بواسطة الأنف.', 'نشم الأشياء بالخشم.', true, 'nose-smell', d(10)),
  tf('smell', 'smell-helps', 'حاسة الشم تساعدنا في التعرف على روائح الأشياء حولنا.', 'حاسة الشم تعرفنا على الروايح.', true, 'nose-smell', d(15)),
  tf('smell', 'danger', 'من السلوكيات غير السليمة التي تضر الأنف شم الروائح الخطرة.', 'الروايح الخطرة تضر الخشم.', true, 'nose-harm', d(20)),

  // 5. كيف نكتشف الأشياء بحاسة اللمس؟ (pages 47–51) ──────────────────────────
  tick('touch', 'organ', 'العضو الخاص بحاسة اللمس:', 'أي عضو نلمس فيه؟', ['hand'], others('hand'), 3, 'hand-touch', d(10), 'sense_organ'),
  tick('touch', 'soft', 'شيء ملمسه ناعم:', 'أي شي ملمسه ناعم؟', ['feather'], ['stone', 'cactus', 'wood'], 3, 'textures', d(15), 'textures'),
  tick('touch', 'squishy', 'شيء ملمسه طري:', 'أي شي ملمسه طري؟', ['teddy', 'sponge'], ['stone', 'pencil', 'book'], 3, 'textures', d(20), 'textures'),
  tick('touch', 'rough', 'شيء ملمسه خشن:', 'أي شي ملمسه خشن؟', ['cactus', 'wood'], ['feather', 'teddy', 'sponge'], 3, 'textures', d(20), 'textures'),
  tick('touch', 'harm', 'سلوك يضر اليد:', 'أي سلوك يضر اليد؟', HAND_BAD, CARING, 2, 'hand-care', d(20), 'sense_harm'),
  table(
    'touch',
    'textures',
    [
      [['شيء ملمسه ناعم.', 'شي ملمسه ناعم.'], 'feather'],
      [['شيء ملمسه خشن.', 'شي ملمسه خشن.'], 'cactus'],
      [['شيء ملمسه طري.', 'شي ملمسه طري.'], 'teddy'],
      [['شيء ملمسه قاس.', 'شي ملمسه قاسي.'], 'stone'],
      [['شيء ملمسه بارد جدا.', 'شي بارد وايد.'], 'ice'],
      [['شيء ملمسه ساخن جدا.', 'شي حار وايد.'], 'tea'],
    ],
    [],
    3,
    'textures',
    d(30),
    'textures',
    'صنف الصور التالية حسب الملمس وذلك بوضع الرقم المناسب لها في الجدول التالي:',
  ),
  choose('touch', 'hot', 'ماذا تفعل إذا أردت لمس شيء ساخن؟', 'إذا نبي نلمس شي حار، شنو نسوي؟', 'hand-hot', ['أستخدم قفازات أو أطلب المساعدة', 'نلبس قفازات أو نطلب مساعدة'], [['ألمسه بيدي مباشرة', 'نلمسه بإيدنا على طول'], ['أضغط عليه بقوة', 'نضغط عليه بقوة']], 'hand-care', d(20), 'sense_care'),
  word('touch', 'soap', 'من طرق المحافظة على اليد غسلها بالماء و', '.', 'الصابون', 'الزيت', 'نغسل ايدينا بالماي والزيت؟ ولا الصابون؟', 'hand-care', d(15), 'sense_care', false),
  tf('touch', 'eye-touch', 'العين هي العضو الخاص بحاسة اللمس.', 'العين هي عضو اللمس.', false, 'hand-touch', d(15)),
  tf('touch', 'hand', 'نلمس الأشياء من حولنا بواسطة اليد.', 'نلمس الأشياء بإيدنا.', true, 'hand-touch', d(10)),
  tf('touch', 'same', 'ملمس الأشياء حولنا متشابه.', 'كل الأشياء ملمسها نفس الشي.', false, 'textures', d(20)),
  tf('touch', 'rock', 'الصخور ملمسها قاس.', 'الصخر ملمسه قاسي.', true, 'textures', d(15)),
  tf('touch', 'mitts', 'لبس القفازات القماشية عند لمس الأشياء الساخنة يحافظ على اليد.', 'القفازات تحمي إيدنا من الحار.', true, 'hand-care', d(20)),

  // 6. كيف نعرف طعم الأشياء؟ (pages 52–56) ─────────────────────────────────
  tick('taste', 'organ', 'العضو الخاص بحاسة التذوق:', 'أي عضو نذوق فيه؟', ['tongue'], others('tongue'), 3, 'tongue-taste', d(10), 'sense_organ'),
  tick('taste', 'sour', 'أحد الأطعمة التالية طعمه حامض:', 'أي أكل طعمه حامض؟', ['lemon'], ['ice-cream', 'candy', 'cookie'], 3, 'tastes', d(15), 'tastes'),
  tick('taste', 'bitter', 'أحد الأطعمة التالية طعمه مر:', 'أي شي طعمه مر؟', ['coffee'], ['milk', 'bread', 'grapes'], 3, 'tastes', d(20), 'tastes'),
  tick('taste', 'salty', 'أحد الأطعمة التالية طعمه مالح:', 'أي أكل طعمه مالح؟', ['cheese', 'salt', 'fries'], ['orange', 'ice-cream', 'chocolate'], 3, 'tastes', d(20), 'tastes'),
  tick('taste', 'sweet', 'أحد الأطعمة التالية طعمه حلو:', 'أي أكل طعمه حلو؟', ['candy', 'banana', 'donut'], ['olives', 'lemon', 'fries'], 3, 'tastes', d(15), 'tastes'),
  tick('taste', 'harm', 'سلوك يضر اللسان:', 'أي سلوك يضر اللسان؟', TONGUE_BAD, CARING, 2, 'tongue-care', d(20), 'sense_harm'),
  table(
    'taste',
    'tastes',
    [
      [['طعمه حلو.', 'طعمه حلو.'], 'donut'],
      [['طعمه مر.', 'طعمه مر.'], 'coffee'],
      [['طعمه حامض.', 'طعمه حامض.'], 'lemon'],
      [['طعمه مالح.', 'طعمه مالح.'], 'fries'],
    ],
    [],
    3,
    'tastes',
    d(30),
    'tastes',
    'صنف الأطعمة التالية حسب طعمها وذلك بوضع الرقم المناسب لها في الجدول التالي:',
  ),
  choose('taste', 'new-food', 'أي مما يلي يمثل سلوكا صحيحا عند تجربة طعام جديد؟', 'إذا جربنا أكل يديد، شنو الصح؟', 'tongue-hot', ['أتذوقه بحذر أولا', 'نذوقه شوي شوي أول'], [['آكله بسرعة', 'ناكله بسرعة'], ['أرميه', 'نقطه']], 'new-food', d(20), 'sense_care'),
  word('taste', 'hot', 'من طرق المحافظة على اللسان عدم تناول الطعام', '.', 'الساخن', 'البارد', 'نحمي اللسان من الأكل البارد؟ ولا الحار وايد؟', 'tongue-care', d(20), 'sense_care'),
  tf('taste', 'tongue', 'اللسان هو العضو الخاص بحاسة التذوق.', 'اللسان هو عضو التذوق.', true, 'tongue-taste', d(10)),
  tf('taste', 'nose', 'نتذوق طعم الأشياء من حولنا بواسطة الأنف.', 'نذوق الأكل بالخشم.', false, 'tongue-taste', d(15)),
  tf('taste', 'differ', 'مذاق الأطعمة من حولنا مختلف.', 'طعم الأكل يختلف.', true, 'tastes', d(15)),
  tf('taste', 'cold', 'من طرق المحافظة على اللسان عدم تناول الطعام البارد.', 'نحمي اللسان إذا ما كلنا الأكل البارد.', false, 'tongue-care', d(25)),

  // 7. ماذا نأكل؟ (pages 57–60) ─────────────────────────────────────────────
  tick('eating', 'healthy', 'طعام صحي:', 'أي أكل صحي؟', HEALTHY, UNHEALTHY, 3, 'healthy', d(10), 'healthy_food'),
  tick('eating', 'unhealthy', 'طعام غير صحي:', 'أي أكل مو صحي؟', UNHEALTHY, HEALTHY, 3, 'unhealthy', d(15), 'healthy_food'),
  tick('eating', 'result', 'أحد مظاهر تناول الطعام الصحي:', 'أي صورة تبين الأكل الصحي؟', ['kid-running', 'kid-happy'], ['kid-sick', 'kid-tired'], 2, 'healthy-helps', d(20), 'food_effects'),
  marks('eating', 'sick', 'circle', 'حوط الصور التي تبين نتيجة تناول غذاء غير صحي.', 'الأكل غير الصحي شنو يسوي فينا؟ نحط دائرة على صوره.', ['kid-sick', 'kid-tired'], ['kid-running', 'kid-happy'], 2, 2, 'unhealthy-sick', d(25), 'food_effects', 'حوط الصور التي تبين نتيجة تناول غذاء غير صحي:'),
  choose('eating', 'benefit', 'ماذا يفعل الغذاء الصحي لأجسامنا؟', 'الأكل الصحي، شنو يسوي فينا؟', 'kid-running', ['يساعدنا على النمو والنشاط', 'يكبرنا ويعطينا نشاط'], [['يجعلنا نمرض', 'يمرضنا'], ['يشعرنا بالتعب', 'يتعبنا']], 'healthy-helps', d(20), 'food_effects'),
  word('eating', 'soda', 'المشروبات الغازية من الأطعمة', '.', 'غير الصحية', 'الصحية', 'المشروبات الغازية صحية؟ ولا مو صحية؟', 'unhealthy', d(15), 'healthy_food', false),
  word('eating', 'active', 'الأطعمة الصحية تساعدنا على النمو وتعطينا', '.', 'نشاطا', 'كسلا', 'الأكل الصحي يعطينا نشاط؟ ولا كسل؟', 'healthy-helps', d(15), 'food_effects'),
  word('eating', 'diseases', 'كثرة تناول الأطعمة غير الصحية تسبب', '.', 'الأمراض', 'الصحة', 'كثرة الأكل غير الصحي تجيب الصحة؟ ولا الأمراض؟', 'unhealthy-sick', d(20), 'food_effects', false),
  tf('eating', 'fruit', 'الفواكه والخضار من الأطعمة الصحية.', 'الفواكه والخضار أكل صحي.', true, 'healthy', d(10)),
  tf('eating', 'growth', 'الأطعمة الصحية تساعدنا على النمو.', 'الأكل الصحي يكبرنا.', true, 'healthy-helps', d(15)),
  tf('eating', 'soda', 'المشروبات الغازية من الأطعمة الصحية.', 'المشروبات الغازية أكل صحي.', false, 'unhealthy', d(15)),
  tf('eating', 'sweets-only', 'أكل الحلويات فقط مفيد للجسم.', 'إذا كلنا بس حلاوة، نصير أقوى.', false, 'unhealthy-sick', d(20)),

  // 8. ما الأطعمة الصالحة للأكل؟ (pages 61–64) ──────────────────────────────
  tick('edible', 'preserved', 'من الأطعمة المحفوظة التي نأكلها:', 'أي أكل محفوظ؟', ['can'], ['lettuce', 'grapes', 'meat'], 3, 'edible-kinds', d(20), 'edible_kinds'),
  tick('edible', 'no-fridge', 'طعام صالح للأكل لا يحتاج إلى تبريد:', 'أي أكل ما يبيله ثلاجة؟', ['can', 'cookie', 'chocolate'], ['cucumber', 'milk', 'strawberry'], 3, 'edible-kinds', d(25), 'edible_kinds'),
  tick('edible', 'spoils-fast', 'طعام طازج يفسد بسرعة إذا ترك خارج الثلاجة:', 'أي أكل يخرب بسرعة برا الثلاجة؟', ['strawberry', 'milk', 'fish'], ['cookie', 'chocolate', 'can'], 3, 'fridge', d(30), 'edible_kinds'),
  tick('edible', 'sick-sign', 'من أضرار تناول الطعام الفاسد:', 'الأكل الخربان، شنو يسوي فينا؟', ['sick-stomach', 'sick-nausea', 'sick-appetite'], ['kid-running', 'kid-happy'], 2, 'spoiled-sick', d(20), 'spoiled_effects'),
  marks('edible', 'inedible', 'circle', 'حدد الطعام غير الصالح للأكل بوضع (○) حوله.', 'أي أكل خربان؟ نحط عليه دائرة.', ['bad-banana', 'bad-cheese', 'bad-apple'], ['ok-milk', 'ok-eggs', 'ok-chicken'], 2, 2, 'inedible', d(20), 'spoiled_signs', 'حدد على الرسم الطعام غير الصالح للأكل بوضع (○) حوله:'),
  about(
    'edible',
    'kind',
    'choose',
    'هذا الطعام:',
    'هالأكل، شنو نوعه؟',
    written('edible-kind', ['طازج', 'محفوظ', ['فاسد', 'خربان'], 'منتهي الصلاحية']),
    [
      { picture: 'pic:food-fresh', answer: 'o1', fact: 'edible-kinds' },
      { picture: 'pic:food-preserved', answer: 'o2', fact: 'edible-kinds' },
      { picture: 'pic:food-spoiled', answer: 'o3', fact: 'inedible' },
      { picture: 'pic:food-expired', answer: 'o4', fact: 'inedible' },
    ],
    d(30),
    'edible_kinds',
    true,
  ),
  word('edible', 'mold', 'الأطعمة غير الصالحة يوجد عليها', '.', 'عفن', 'ماء', 'الأكل الخربان يكون عليه ماي؟ ولا عفن؟', 'inedible', d(15), 'spoiled_signs'),
  word('edible', 'cooling', 'نحافظ على الأطعمة الطازجة بـ', '.', 'التبريد', 'التسخين', 'نحافظ على الأكل الطازج بالتبريد؟ ولا التسخين؟', 'fridge', d(20), 'edible_kinds'),
  word('edible', 'sick', 'تناول الطعام الفاسد يسبب', '.', 'المرض', 'الصحة', 'الأكل الخربان يجيب الصحة؟ ولا المرض؟', 'spoiled-sick', d(15), 'spoiled_effects', false),
  tf('edible', 'fridge', 'الأطعمة الطازجة تحتاج إلى تبريد كي لا تفسد بسرعة.', 'الأكل الطازج يبيله ثلاجة عشان ما يخرب.', true, 'fridge', d(15)),
  tf('edible', 'vomit', 'التقيؤ والحمى من مظاهر تناول طعام صالح للأكل.', 'الاستفراغ والصخونة من الأكل الزين.', false, 'spoiled-sick', d(25)),
  tf('edible', 'kinds', 'تصنف الأطعمة غير الصالحة للأكل إلى فاسدة ومحفوظة.', 'الأكل الخربان نوعين: فاسد ومحفوظ.', false, 'inedible', d(30)),
  tf('edible', 'mold-expired', 'وجود العفن على الطعام علامة على أنه طعام فاسد.', 'العفن على الأكل يعني إنه خربان.', true, 'inedible', d(20)),
]

// ── Narration ─────────────────────────────────────────────────────────────

/** Maryam's lines for the moments around the questions, shared by both copies. */
export const AR_LINES = {
  welcome: [
    'حياكم! اليوم بنتعرف على جسمنا وحواسنا الخمس.',
    'أهلا وسهلا! نشوف، ونسمع، ونشم، ونلمس، ونذوق. يلا نبدأ!',
    'مستعدين؟ جسمنا وأكلنا ينطرونا!',
  ],
  'test-intro': ['هذا نموذج اختبار… مثل ورقة المدرسة بالضبط.', 'يلا نجرب الاختبار… سؤال ورا سؤال، وعلى راحتنا.'],
  /** A board (a table, the homes, the numbers): a wrong number was tried. */
  'board-wrong': ['نجرب رقم غيره!', 'مو هني مكانه!', 'نطالع مرة ثانية على مهل.'],
  /** A board, a picture or a colouring that missed: before the explanation. */
  review: ['نطالع الحل الصح سوا…', 'هذا هو الحل… ونتعلم منه.', 'خلنا نشوف الجواب الصح مع بعض.'],
  /** A wrong choice: a kind word, then the right answer and the explanation. */
  retry: [
    'الغلط يعلمنا!',
    'قربنا وايد! هذا هو الصح.',
    'الحين عرفناها صح!',
    'عادي، حتى العلماء يغلطون!',
    'شوي شوي ونصير أشطر.',
    'المحاولة حلوة… والصح هذا.',
    'كل غلطة تعلمنا درس جديد.',
  ],
  cheer: [
    'جواب يشرح الصدر!',
    'يا سلام عليه من جواب!',
    'هذا جواب علماء!',
    'تبارك الرحمن!',
    'بالضبط جذي!',
    'إي والله صح!',
    'جواب يبيض الوجه!',
    'حلو حيل!',
    'هذا هو الجواب!',
    'زين زين زين!',
    'صح من أول مرة!',
    'فكرة حلوة… وجواب صح!',
    'طلع صح!',
    'صح وألف صح!',
  ],
  'cheer-senses': ['حواسنا الخمس شغالة!', 'جسمنا نعرفه زين!'],
  'cheer-food': ['أكل صحي وجواب صحي!', 'جذي نختار أكلنا صح!'],
  'cheer-scene': ['عيون صقر!', 'ما فاتنا شي!'],
  'cheer-numbers': ['الأرقام كلها بمكانها!', 'ولا رقم غلط!'],
  /** Three, then five right answers running. */
  'streak-3': ['ثلاثة على التوالي… يا سلام!', 'ثلاثة صح والرابع ياي!'],
  'streak-5': ['خمسة على التوالي… شي ولا أروع!', 'خمسة صح ورا بعض! نجم العلوم!'],
  'done-great': ['خلصنا الجولة ونتيجتنا تبيض الوجه!', 'كل النجوم! حواسنا كلها فرحانة.'],
  'done-good': ['زين ما سوينا! ومرة ثانية نصير أحسن.', 'خلصنا الجولة… والمرة الياية نجمع نجوم أكثر.'],
} as const satisfies Record<string, readonly string[]>

export type ArGroup = keyof typeof AR_LINES

/** Lines that speak to the child: a girl in «علوم - بنات», a boy in «علوم - أولاد». */
export const YOU_LINES = {
  girls: {
    cheer: ['يا بطلة!', 'يا شاطرة!', 'يا عالمة صغيرة!'],
    'done-great': ['إنتي عالمة صغيرة!'],
  },
  boys: {
    cheer: ['يا بطل!', 'يا شاطر!', 'يا عالم صغير!'],
    'done-great': ['إنت عالم صغير!'],
  },
} as const satisfies Record<Audience, Record<string, readonly string[]>>

export type YouGroup = keyof (typeof YOU_LINES)['girls']

export interface Line {
  text: string
  clip: string
}

export function arLines(group: ArGroup): Line[] {
  return AR_LINES[group].map((text, n) => ({ text, clip: clip.ar(group, n) }))
}

export function youLines(audience: Audience, group: YouGroup): Line[] {
  return YOU_LINES[audience][group].map((text, n) => ({ text, clip: clip.you(audience, group, n) }))
}

/** Cheers for any question: the shared ones and the copy's own. */
export function cheers(audience: Audience): Line[] {
  return [...arLines('cheer'), ...youLines(audience, 'cheer')]
}

export function doneLines(audience: Audience, great: boolean): Line[] {
  return great ? [...arLines('done-great'), ...youLines(audience, 'done-great')] : arLines('done-good')
}

/** Kind words after a wrong choice. */
export const RETRIES: Line[] = arLines('retry')

/** Cheers made for this kind of question: its board, its picture, its lesson. */
export function ownCheers(question: Pick<Question, 'format' | 'topic'>): Line[] {
  const groups: ArGroup[] = [question.topic === 'eating' || question.topic === 'edible' ? 'cheer-food' : 'cheer-senses']
  if (question.format === 'scene') groups.push('cheer-scene')
  if (question.format === 'table' || question.format === 'number') groups.push('cheer-numbers')
  return groups.flatMap(arLines)
}

/** The streak cheers, by how many right answers ran. */
export const STREAKS: Record<number, Line[]> = { 3: arLines('streak-3'), 5: arLines('streak-5') }

// ── Audio cues ────────────────────────────────────────────────────────────
export interface AudioCue {
  id: string
  /** Kuwaiti (Maryam), without diacritics. */
  text: string
}

export function bare(text: string): string {
  return text.replace(/[ً-ْٰ]/g, '')
}

/**
 * What the voice is sent: the line without diacritics, with Kuwaiti sounds spelled out where the
 * voice would read a word the formal way. «القاري» (bicycle) has the Kuwaiti ق of «نقول»; written
 * with ق the voice said «القارئ» (reader), so it gets «گ». The screen keeps «القاري».
 */
export function voiced(text: string): string {
  return bare(text).replace(/قاري/g, 'گاري')
}

export function audioCues(): AudioCue[] {
  const cues: AudioCue[] = [
    // Only the styles this test asks: the engine keeps the others (homes, sorting, colouring) for later tests.
    ...(Object.keys(ASK_LINES) as Format[])
      .filter((format) => QUESTIONS.some((question) => question.format === format))
      .flatMap((format) => ASK_LINES[format].map((text, n) => ({ id: clip.line(format, n), text }))),
    ...[...SPOKEN].map(([id, text]) => ({ id, text })),
    ...(FACTS_SPOKEN ? (Object.keys(FACTS) as FactId[]).map((id) => ({ id: clip.fact(id), text: FACTS[id].say })) : []),
    ...(Object.keys(AR_LINES) as ArGroup[]).flatMap((group) => arLines(group).map((line) => ({ id: line.clip, text: line.text }))),
    ...(Object.keys(YOU_LINES) as Audience[]).flatMap((audience) =>
      (Object.keys(YOU_LINES[audience]) as YouGroup[]).flatMap((group) => youLines(audience, group).map((line) => ({ id: line.clip, text: line.text }))),
    ),
  ]
  return cues.map((cue) => ({ ...cue, text: voiced(cue.text) }))
}

/** Every clip one question can play, in any round. */
export function questionClips(question: Question): string[] {
  const subjectFacts = question.subjects?.map((subject) => subject.fact) ?? []
  const drawFacts = question.draw?.fact ? question.draw.right.map((option) => question.draw!.fact!(option)) : []
  const rows = question.rowDraw ? question.rowDraw.pairs.map((pair) => pair.row) : question.rows
  return [
    ...ASK_LINES[question.format].map((_, n) => clip.line(question.format, n)),
    ...question.ask.slice(1),
    ...question.options.flatMap((option) => (option.clip ? [option.clip] : [])),
    ...rows.flatMap((row) => (row.clip ? [row.clip] : [])),
    ...(FACTS_SPOKEN ? [question.fact, ...subjectFacts, ...drawFacts].map(clip.fact) : []),
  ]
}

/** Every clip a round needs, so it can be loaded before the first question. */
export function roundClips(questions: Question[], audience: Audience): string[] {
  const moments: ArGroup[] = ['board-wrong', 'review', 'retry']
  return [
    ...new Set([
      ...questions.flatMap(questionClips),
      ...moments.flatMap((group) => arLines(group).map((line) => line.clip)),
      ...[...cheers(audience), ...questions.flatMap(ownCheers), ...Object.values(STREAKS).flat()].map((line) => line.clip),
      ...[...doneLines(audience, true), ...doneLines(audience, false)].map((line) => line.clip),
    ]),
  ]
}

// ── A question for one round ──────────────────────────────────────────────
function pickSome<T>(items: readonly T[], count: number, random: Random): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j]!, copy[i]!]
  }
  return copy.slice(0, count)
}

/** A copy of the question for one round: drawn questions get this round's pictures and rows. */
export function dressQuestion(question: Question, random: Random = Math.random): Question {
  const { draw, pictureDraw, rowDraw, subjects } = question
  if (subjects) {
    const subject = subjects[Math.floor(random() * subjects.length)]!
    return { ...question, picture: subject.picture, answer: subject.answer, fact: subject.fact }
  }
  if (draw) {
    const right = draw.right[Math.floor(random() * draw.right.length)]!
    const wrong = pickSome(
      draw.wrong.filter((option) => option.id !== right.id),
      draw.count,
      random,
    )
    return { ...question, options: [right, ...wrong], answer: right.id, fact: draw.fact ? draw.fact(right) : question.fact }
  }
  if (pictureDraw) {
    const good = pickSome(pictureDraw.good, pictureDraw.goodCount, random)
    const bad = pickSome(pictureDraw.bad, pictureDraw.badCount, random)
    return { ...question, options: pickSome([...good, ...bad], good.length + bad.length, random), good: good.map((option) => option.id) }
  }
  if (rowDraw) {
    const chosen = pickSome(rowDraw.pairs, rowDraw.rows, random)
    const extra = pickSome(spareKeys(rowDraw, chosen), rowDraw.extraCount, random)
    // The book numbers its pictures in a new order every time.
    const keys = pickSome([...chosen.map((pair) => pair.key), ...extra], chosen.length + extra.length, random)
    return { ...question, rows: chosen.map((pair) => pair.row), options: keys }
  }
  return question
}
