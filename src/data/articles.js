// Short articles answering questions families ask. DRAFT medical copy: Dr. Ayman reviews before publishing.
// Body format (dashboard too): blank line between paragraphs, "## " for a heading, "- " for a bullet.
// No outcome promises, no prices, no other doctors named.

export const defaultArticles = [
  {
    slug: 'what-is-brain-angiography',
    category_ar: 'القسطرة المخية',
    category_en: 'Angiography',
    title_ar: 'قسطرة المخ التشخيصية: إيه اللى بيحصل بالظبط؟',
    title_en: 'Diagnostic cerebral angiography: what actually happens?',
    excerpt_ar: 'أكتر سؤال بنسمعه من الأهل: هى بتوجع؟ وهيبقى صاحى؟ هنا الخطوات ببساطة.',
    excerpt_en: 'The question families ask most: does it hurt, and will he be awake? Here are the steps, simply.',
    body_ar: `قسطرة المخ التشخيصية هى أدق طريقة نشوف بيها شرايين المخ من جوه. بنستخدمها لما الرنين أو المقطعية مش كفاية عشان ناخد قرار.

## قبلها
الدكتور بيراجع الأشعة والتحاليل، خصوصًا وظائف الكلى، وبيسأل عن أى حساسية من الصبغة. وبيشرح للمريض وأهله ليه القسطرة المخية محتاجينها، وإيه البدائل.

## أثناءها
- غالبًا بيكون المريض صاحى مع بنج موضعى، ومعاه تخدير خفيف حسب الحالة
- بتدخل أنبوبة رفيعة من شريان الفخد أو الرسغ
- بتتحقن صبغة وبتتصور الشرايين

## بعدها
فترة راحة لكام ساعة، وبعدها الدكتور بيقعد مع الأهل ويشرح اللى ظهر والخطوة الجاية.

كل حالة ليها تفاصيلها، والكلام ده عام. اسأل الدكتور عن حالتك أنت.`,
    body_en: `Diagnostic cerebral angiography is the most precise way to see the brain's arteries from the inside. We use it when MRI or CT is not enough to make a decision.

## Before
The doctor reviews the imaging and blood tests, especially kidney function, and asks about any contrast allergy. He explains to the patient and family why it is needed and what the alternatives are.

## During
- The patient is usually awake, with local anaesthetic and light sedation depending on the case
- A thin tube goes in through the groin or the wrist
- Contrast is injected and the arteries are imaged

## After
A few hours of rest, then the doctor sits with the family to explain what was found and the next step.

Every case has its own details, and this is general information. Ask the doctor about your own case.`,
    published_on: '2026-11-20',
  },
  {
    slug: 'incidental-brain-aneurysm',
    category_ar: 'تمدد الشرايين',
    category_en: 'Aneurysm',
    title_ar: 'ظهر تمدد شريانى بالصدفة فى الأشعة. نعمل إيه؟',
    title_en: 'An aneurysm showed up by chance on a scan. What now?',
    excerpt_ar: 'مش كل تمدد محتاج تدخل. القرار بيعتمد على حجمه ومكانه وحالة المريض.',
    excerpt_en: 'Not every aneurysm needs treatment. The decision depends on its size, location and the patient.',
    body_ar: `كتير من التمددات الشريانية بتظهر بالصدفة فى رنين اتعمل لسبب تانى. أول حاجة: متتخضش، وأول خطوة: تقييم دقيق من متخصص.

## القرار بيعتمد على إيه؟
- حجم التمدد وشكله
- مكانه فى المخ
- سن المريض وصحته العامة
- وجود ضغط عالى أو تدخين أو تاريخ عائلى

## الاختيارات
فى حالات بنتابعها بالأشعة على فترات، وحالات بننصح فيها بعلاج بالقسطرة المخية، وحالات محتاجة رأى جراحى. الدكتور بيشرح كل اختيار ومميزاته وعيوبه، والقرار بيتاخد مع المريض وأهله.

## إمتى تروح الطوارئ فورًا؟
لو حصل صداع مفاجئ وشديد جدًا، أو ترجيع مع تشوش، أو إغماء.`,
    body_en: `Many aneurysms are found by chance on an MRI done for another reason. First, do not panic. The first step is a focused assessment by a specialist.

## What does the decision depend on?
- The aneurysm's size and shape
- Its location in the brain
- The patient's age and general health
- High blood pressure, smoking or family history

## The options
Some cases are followed with scans at intervals, some are advised treatment by catheter, and some need a surgical opinion. The doctor explains each option with its pros and cons, and the decision is made with the patient and family.

## When to go to the emergency room now
A sudden, extremely severe headache, vomiting with confusion, or fainting.`,
    published_on: '2026-11-18',
  },
  {
    slug: 'stroke-signs-every-family-should-know',
    category_ar: 'الجلطات',
    category_en: 'Stroke',
    title_ar: 'علامات الجلطة اللى لازم كل البيت يعرفها',
    title_en: 'Stroke signs every family should know',
    excerpt_ar: 'كل دقيقة بتفرق. اعرف العلامات، واعرف تعمل إيه فى أول دقايق.',
    excerpt_en: 'Every minute counts. Know the signs, and what to do in the first minutes.',
    body_ar: `الجلطة الحادة حالة طوارئ. علاجها له وقت محدد، وكل ما الوصول للمستشفى يبقى أسرع، كل ما الاختيارات تبقى أكتر.

## العلامات المفاجئة
- الوش مايل أو الابتسامة مش متساوية
- ضعف أو تنميل فى دراع أو رجل، خصوصًا فى ناحية واحدة
- الكلام تقيل أو مش مفهوم
- زغللة أو فقدان نظر مفاجئ
- دوخة شديدة أو عدم اتزان مفاجئ

## تعمل إيه؟
- اطلب الإسعاف أو روح أقرب طوارئ فيها أشعة مقطعية فورًا
- اكتب الساعة اللى الأعراض بدأت فيها، أو آخر مرة المريض كان طبيعى
- متديش أكل أو دوا بالبق
- ممكن تكلم العيادة بالتوازى، لكن متستناش رد

علامة واحدة كفاية عشان تتحرك.`,
    body_en: `An acute stroke is an emergency. Its treatment has a time window, and the faster the patient reaches hospital, the more options there are.

## Sudden signs
- A drooping face or uneven smile
- Weakness or numbness in an arm or leg, especially on one side
- Slurred or confused speech
- Sudden blurred or lost vision
- Sudden severe dizziness or loss of balance

## What to do
- Call an ambulance or go straight to the nearest emergency room with a CT scanner
- Write down the time symptoms began, or when the patient was last normal
- Give nothing by mouth, food or medicine
- You can call the clinic in parallel, but do not wait for a reply

One sign is enough to act.`,
    published_on: '2026-11-15',
  },
  {
    slug: 'carotid-stenosis-when-to-act',
    category_ar: 'شرايين الرقبة',
    category_en: 'Carotid arteries',
    title_ar: 'ضيق شريان الرقبة: إمتى المتابعة كفاية وإمتى نتدخل؟',
    title_en: 'Carotid narrowing: when is follow-up enough, and when to act?',
    excerpt_ar: 'نسبة الضيق مش هى كل الحكاية. الأعراض وشكل الترسيب بيفرقوا فى القرار.',
    excerpt_en: 'The percentage is not the whole story. Symptoms and plaque type also shape the decision.',
    body_ar: `ضيق شريان الرقبة (السباتى) شائع مع السن والسكر والضغط والتدخين. بيتكشف غالبًا بالدوبلر.

## إيه اللى بيحدد القرار؟
- هل فى أعراض حصلت قبل كده، زى نوبة عابرة أو جلطة
- نسبة الضيق وشكل الترسيب
- صحة المريض العامة والأمراض التانية

## الاختيارات
العلاج بالأدوية وضبط عوامل الخطر أساسى فى كل الحالات. وفى حالات معينة بيتناقش التدخل، سواء بدعامة بالقسطرة المخية أو بالجراحة، والدكتور بيشرح الفرق بينهم بوضوح.

## اللى نطلبه منك
هات الدوبلر والأشعة كلها، وقائمة الأدوية، وأى تقارير عن أعراض قبل كده.`,
    body_en: `Narrowing of the neck (carotid) artery is common with age, diabetes, high blood pressure and smoking. It is usually found on a Doppler scan.

## What shapes the decision?
- Whether there were symptoms before, such as a TIA or a stroke
- The degree of narrowing and the type of plaque
- The patient's general health and other conditions

## The options
Medicines and control of risk factors matter in every case. In certain cases an intervention is discussed, either a stent by catheter or surgery, and the doctor explains the difference clearly.

## What we ask you to bring
The Doppler and all imaging, your medicine list, and any reports of earlier symptoms.`,
    published_on: '2026-11-10',
  },
  // Scheduled: two a month, 10 Dec 2026 to 25 Dec 2027. Each one shows on the site from its published_on date (Cairo).
  {
    slug: 'winter-and-stroke-risk',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "الشتا والجلطات: ليه الخطر بيزيد فى البرد؟",
    title_en: "Winter and stroke: why the risk rises in the cold",
    excerpt_ar: "البرد بيرفع الضغط وبيخلى الدم أتقل. خطوات بسيطة تحمى اللى عندهم عوامل خطر.",
    excerpt_en: "Cold raises blood pressure and thickens the blood. Simple steps protect people at risk.",
    body_ar: "فى الشتا الشرايين بتضيق عشان الجسم يحافظ على حرارته، فالضغط بيعلى. وقلة شرب المية وقلة الحركة بتخلى الدم أتقل. عشان كده حالات الجلطات بتزيد فى الشهور الباردة، خصوصًا عند كبار السن.\n\n## مين محتاج ياخد باله أكتر؟\n- مرضى الضغط والسكر\n- اللى عندهم رجفان أذينى أو أمراض قلب\n- المدخنين\n- اللى حصلهم جلطة قبل كده\n\n## خطوات بسيطة\n- قيس الضغط بانتظام فى الشتا، ولو بيعلى كلم الدكتور يظبط العلاج\n- اشرب مية حتى لو مش عطشان\n- البس تقيل واطلع من البيت الدافى للبرد بالتدريج\n- متوقفش أى دوا من نفسك\n\nلو ظهر ضعف مفاجئ فى ناحية، أو عوج فى البُق، أو تقل فى الكلام: ده طوارئ. روح أقرب مستشفى فيها قسطرة مخية فورًا.",
    body_en: "In winter the arteries narrow to keep the body warm, so blood pressure rises. Drinking less and moving less make the blood thicker. That is why strokes rise in the cold months, especially in older people.\n\n## Who needs to be more careful?\n- People with high blood pressure or diabetes\n- People with atrial fibrillation or heart disease\n- Smokers\n- Anyone who has had a stroke before\n\n## Simple steps\n- Check your blood pressure regularly in winter, and if it rises ask the doctor to adjust treatment\n- Drink water even if you are not thirsty\n- Dress warmly and move from a warm house into the cold gradually\n- Never stop a medicine on your own\n\nSudden weakness on one side, a drooping mouth or slurred speech is an emergency. Go straight to the nearest hospital with brain catheterization.",
    published_on: '2026-12-10',
  },
  {
    slug: 'headache-red-flags',
    category_ar: "الصداع",
    category_en: "Headache",
    title_ar: "إمتى الصداع يبقى خطر؟ علامات متستناش عليها",
    title_en: "When is a headache dangerous? Signs not to wait on",
    excerpt_ar: "أغلب الصداع مش خطير، لكن فيه أنواع لازم تتشاف فى نفس اليوم.",
    excerpt_en: "Most headaches are not serious, but some need to be seen the same day.",
    body_ar: "الصداع من أكتر الشكاوى، وأغلبه صداع توتر أو صداع نصفى. لكن فيه علامات بتقول إن السبب ممكن يكون فى شرايين المخ أو جواه.\n\n## روح الطوارئ فورًا لو\n- صداع مفاجئ وشديد جدًا، كأنه \"أسوأ صداع فى حياتك\"، بيوصل لقمته فى ثوانى\n- صداع مع تشنجات أو إغماء\n- صداع مع ضعف أو تنميل فى ناحية، أو زغللة، أو تقل فى الكلام\n- صداع مع سخونية وتيبس فى الرقبة\n\n## احجز كشف قريب لو\n- الصداع بدأ جديد بعد سن الخمسين\n- بيزيد يوم عن يوم أو بيصحيك من النوم\n- بيتغير شكله عن اللى متعود عليه\n- صداع بعد خبطة فى الراس\n\nالصداع المفاجئ الشديد ممكن يكون نزيف من تمدد شريانى، وده محتاج أشعة مقطعية على طول. متاخدش مسكنات وتستنى.",
    body_en: "Headache is one of the most common complaints, and most are tension headaches or migraine. But some signs suggest the cause may be in the brain's arteries or inside the brain.\n\n## Go to the emergency room at once if\n- A sudden, extremely severe headache, \"the worst of your life\", peaks within seconds\n- Headache comes with a seizure or fainting\n- Headache comes with weakness or numbness on one side, blurred vision or slurred speech\n- Headache comes with fever and a stiff neck\n\n## Book a visit soon if\n- A new headache starts after age 50\n- It gets worse day by day or wakes you from sleep\n- It changes from your usual pattern\n- It follows a blow to the head\n\nA sudden severe headache can be bleeding from an aneurysm and needs a CT scan straight away. Do not take painkillers and wait.",
    published_on: '2026-12-25',
  },
  {
    slug: 'blood-pressure-protects-brain',
    category_ar: "الوقاية",
    category_en: "Prevention",
    title_ar: "ظبط الضغط أهم حاجة تحمى بيها مخك",
    title_en: "Controlling blood pressure is the best way to protect your brain",
    excerpt_ar: "الضغط العالى أكبر سبب للجلطات والنزيف فى المخ، وغالبًا مالوش أعراض.",
    excerpt_en: "High blood pressure is the biggest cause of stroke and brain bleeding, and it usually has no symptoms.",
    body_ar: "الضغط العالى بيأثر على شرايين المخ الصغيرة والكبيرة مع الوقت. بيزود خطر الجلطة، والنزيف، وحتى مشاكل الذاكرة.\n\n## الأرقام\n- الطبيعى أقل من 120 على 80\n- لو عندك جلطة سابقة أو سكر، الدكتور غالبًا هيستهدف أقل من 130 على 80\n\n## إزاى تقيس صح فى البيت؟\n- اقعد 5 دقايق هادى قبل القياس\n- الدراع على الترابيزة فى مستوى القلب\n- مفيش قهوة ولا سجاير قبلها بنص ساعة\n- اكتب القراءات أسبوع وهاتها معاك\n\n## اللى بيفرق\n- قلل الملح والمخللات والجبن القديمة\n- امشى نص ساعة أغلب أيام الأسبوع\n- خس ولو كام كيلو\n- خد الدوا كل يوم حتى لو القراءات بقت كويسة\n\nابدأ السنة الجديدة وانت عارف أرقامك.",
    body_en: "Over time, high blood pressure damages both small and large brain arteries. It raises the risk of stroke, bleeding and even memory problems.\n\n## The numbers\n- Normal is below 120/80\n- After a stroke or with diabetes, the doctor will usually aim for below 130/80\n\n## Measuring correctly at home\n- Sit quietly for 5 minutes first\n- Rest your arm on a table at heart level\n- No coffee or cigarettes for half an hour before\n- Record a week of readings and bring them with you\n\n## What makes a difference\n- Less salt, pickles and aged cheese\n- Walk for half an hour on most days\n- Lose even a few kilos\n- Take your medicine every day, even when readings look good\n\nStart the new year knowing your numbers.",
    published_on: '2027-01-10',
  },
  {
    slug: 'thrombectomy-time-window',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "شفط الجلطة بالقسطرة المخية: ليه كل دقيقة بتفرق؟",
    title_en: "Removing a stroke clot by catheter: why every minute counts",
    excerpt_ar: "فى جلطات الشرايين الكبيرة، القسطرة المخية ممكن تشيل الجلطة. لكن الوقت هو العامل الأهم.",
    excerpt_en: "In large-artery strokes a catheter can remove the clot, but time is the key factor.",
    body_ar: "لما جلطة تسد شريان كبير فى المخ، خلايا المخ بتبدأ تموت بسرعة. فيه علاجين ممكن يفتحوا الشريان: دوا مذيب للجلطة فى الوريد، وشفط الجلطة بالقسطرة المخية.\n\n## يعنى إيه شفط الجلطة؟\nأنبوبة رفيعة بتدخل من شريان الفخد أو الرسغ لحد مكان الجلطة فى المخ، وبتسحبها أو تشفطها. الإجراء ده بيتعمل فى مراكز فيها قسطرة مخية وفريق جاهز.\n\n## الوقت\n- كل ما الشريان يتفتح بدرى، فرصة الحفاظ على وظايف المخ أعلى\n- فى حالات كتير بيتعمل فى أول 6 ساعات، وفى حالات مختارة لحد 24 ساعة حسب الأشعة\n\n## دورك كأهل\n- اعرف علامات الجلطة واتحرك فورًا\n- اكتب الساعة اللى المريض كان فيها كويس آخر مرة\n- روح مستشفى فيها قسطرة مخية لو ممكن\n\nقرار العلاج بيعتمد على الأشعة وحالة المريض، ومش كل جلطة مناسبة للقسطرة المخية.",
    body_en: "When a clot blocks a large brain artery, brain cells start dying quickly. Two treatments can open the artery: a clot-dissolving drug through a vein, and removing the clot by catheter (thrombectomy).\n\n## What is thrombectomy?\nA thin tube goes in through the groin or wrist artery up to the clot in the brain and pulls or suctions it out. It is done in centres with brain catheterization and a team on call.\n\n## Time\n- The earlier the artery is opened, the better the chance of keeping brain function\n- It is often done within the first 6 hours, and in selected cases up to 24 hours depending on the scans\n\n## The family's role\n- Know the stroke signs and act at once\n- Note the time the patient was last seen well\n- Go to a hospital with brain catheterization if you can\n\nThe treatment decision depends on the scans and the patient's condition; not every stroke is suitable for a catheter.",
    published_on: '2027-01-25',
  },
  {
    slug: 'ramadan-fasting-after-stroke',
    category_ar: "الوقاية",
    category_en: "Prevention",
    title_ar: "الصيام بعد الجلطة أو مع أدوية السيولة",
    title_en: "Fasting after a stroke or on blood thinners",
    excerpt_ar: "ناس كتير بيقدروا يصوموا بأمان بعد تظبيط مواعيد الدوا مع الدكتور قبل رمضان.",
    excerpt_en: "Many people can fast safely once medicine times are adjusted with the doctor before Ramadan.",
    body_ar: "سؤال بنسمعه كل سنة: ينفع أصوم بعد الجلطة؟ الإجابة بتختلف من حالة لحالة، والأهم إنك تسأل قبل رمضان مش فى نصه.\n\n## مين غالبًا ينفع يصوم؟\n- اللى حالته مستقرة من شهور\n- الضغط والسكر مظبوطين\n- الأدوية ممكن تتنقل لمواعيد الفطار والسحور\n\n## مين غالبًا منصحوش؟\n- جلطة أو نزيف حديث فى الأسابيع الأخيرة\n- سكر مش مظبوط أو بيوطى كتير\n- مشاكل بلع أو محتاج سوائل كتير\n\n## نصايح\n- أدوية السيولة والضغط متتوقفش، بس مواعيدها تتغير بالاتفاق مع الدكتور\n- اشرب مية كفاية بين الفطار والسحور\n- قلل الملح والمخللات فى السحور\n- لو حسيت بدوخة شديدة أو ضعف أو صداع غريب: افطر وكلم الدكتور\n\nاحجز زيارة قبل رمضان عشان نراجع الأدوية سوا.",
    body_en: "A question we hear every year: can I fast after a stroke? The answer differs from case to case, and the important thing is to ask before Ramadan, not in the middle of it.\n\n## Who can usually fast?\n- People who have been stable for months\n- Blood pressure and sugar are controlled\n- Medicines can move to iftar and suhoor times\n\n## Who is usually advised not to?\n- A recent stroke or bleed in the last few weeks\n- Uncontrolled sugar or frequent lows\n- Swallowing problems or a need for a lot of fluids\n\n## Tips\n- Do not stop blood thinners or blood pressure medicines; change their timing with the doctor\n- Drink enough water between iftar and suhoor\n- Cut salt and pickles at suhoor\n- If you feel severe dizziness, weakness or an unusual headache, break the fast and call the doctor\n\nBook a visit before Ramadan so we can review your medicines together.",
    published_on: '2027-02-10',
  },
  {
    slug: 'epilepsy-and-ramadan',
    category_ar: "الصرع",
    category_en: "Epilepsy",
    title_ar: "الصرع ورمضان: إزاى تصوم من غير ما تزود النوبات؟",
    title_en: "Epilepsy and Ramadan: fasting without more seizures",
    excerpt_ar: "قلة النوم وتغيير مواعيد الدوا من أكتر أسباب زيادة النوبات فى رمضان.",
    excerpt_en: "Lack of sleep and changed medicine times are common reasons for more seizures in Ramadan.",
    body_ar: "كتير من مرضى الصرع المستقر بيقدروا يصوموا، لكن رمضان بيغير حاجتين مهمين: مواعيد الدوا ومواعيد النوم. والاتنين ممكن يزودوا النوبات.\n\n## قبل رمضان\n- راجع الدكتور: بعض الأدوية ممكن تتاخد مرتين فى اليوم بدل تلاتة، أو تتغير لنوع ممتد المفعول\n- متغيرش الجرعات من نفسك\n\n## فى رمضان\n- الدوا فى ميعاده بالظبط عند الفطار والسحور\n- نام كفاية، والسهر هو العدو الأول\n- اشرب مية كفاية\n- خد بالك من السكر لو كنت مريض سكر برضه\n\n## إمتى تفطر؟\nلو جاتلك نوبة، أو حسيت بالعلامات اللى بتسبق النوبة عندك، افطر وخد الدوا وكلم الدكتور.\n\nالمرضى اللى نوباتهم مش مظبوطة غالبًا بننصحهم يأجلوا الصيام لحد ما الحالة تستقر.",
    body_en: "Many people with stable epilepsy can fast, but Ramadan changes two important things: medicine times and sleep times. Both can increase seizures.\n\n## Before Ramadan\n- See the doctor: some medicines can be taken twice a day instead of three times, or switched to a long-acting form\n- Do not change doses yourself\n\n## During Ramadan\n- Take your medicine exactly on time at iftar and suhoor\n- Sleep enough; late nights are the main enemy\n- Drink enough water\n- Watch your sugar if you also have diabetes\n\n## When to break the fast\nIf you have a seizure, or feel your usual warning signs, break the fast, take your medicine and call the doctor.\n\nWe usually advise people whose seizures are not controlled to postpone fasting until things settle.",
    published_on: '2027-02-25',
  },
  {
    slug: 'tia-mini-stroke-warning',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "الجلطة العابرة: خمس دقايق وراحت، بس ده إنذار",
    title_en: "TIA, the mini-stroke: gone in minutes, but a warning",
    excerpt_ar: "الأعراض اللى بتروح لوحدها ممكن تكون مقدمة لجلطة كبيرة فى الأيام الجاية.",
    excerpt_en: "Symptoms that go away on their own can come before a major stroke in the following days.",
    body_ar: "الجلطة العابرة يعنى أعراض جلطة بتيجى فجأة وتروح فى دقايق أو ساعات: ضعف فى إيد، تقل فى الكلام، أو عين بتضلم. الأهل غالبًا بيرتاحوا لما الأعراض تروح، وده الخطر.\n\n## ليه هى مهمة؟\nلأن نسبة من الناس بيجيلهم جلطة كاملة فى الأيام أو الأسابيع اللى بعدها، والخطر أعلى فى أول 48 ساعة.\n\n## المفروض يحصل إيه؟\n- كشف وأشعة فى نفس اليوم\n- دوبلر على شرايين الرقبة\n- رسم قلب وأحيانًا هولتر\n- تحاليل سكر ودهون\n\n## العلاج\nعلى حسب السبب: أدوية سيولة أو مضادات صفايح، ظبط الضغط والدهون، وأحيانًا دعامة لشريان الرقبة لو الضيق شديد.\n\nالعلاج بدرى بيقلل خطر الجلطة الكبيرة بشكل واضح. متستناش.",
    body_en: "A transient ischaemic attack (TIA) means stroke symptoms that come suddenly and go within minutes or hours: a weak hand, slurred speech, or vision going dark in one eye. Families often relax when the symptoms pass, and that is the danger.\n\n## Why does it matter?\nBecause some people have a full stroke in the following days or weeks, and the risk is highest in the first 48 hours.\n\n## What should happen\n- Examination and imaging the same day\n- A Doppler of the neck arteries\n- An ECG and sometimes a Holter monitor\n- Sugar and lipid tests\n\n## Treatment\nDepending on the cause: anticoagulants or antiplatelets, controlling blood pressure and cholesterol, and sometimes a stent for a tightly narrowed neck artery.\n\nEarly treatment clearly lowers the risk of a major stroke. Do not wait.",
    published_on: '2027-03-10',
  },
  {
    slug: 'brain-avm-explained',
    category_ar: "التشوهات الشريانية",
    category_en: "AVM",
    title_ar: "التشوه الشريانى الوريدى فى المخ: يعنى إيه وبيتعالج إزاى؟",
    title_en: "Brain arteriovenous malformation: what it is and how it is treated",
    excerpt_ar: "تشابك غير طبيعى بين شرايين وأوردة المخ، ساعات بيتكشف بالصدفة وساعات بعد نزيف أو تشنجات.",
    excerpt_en: "An abnormal tangle between brain arteries and veins, sometimes found by chance and sometimes after a bleed or seizure.",
    body_ar: "فى الطبيعى الدم بيعدى من الشرايين للشعيرات الدقيقة وبعدين للأوردة. فى التشوه الشريانى الوريدى (AVM) فيه كُبة من الأوعية بتوصل الشريان بالوريد على طول، فالضغط عليها بيبقى عالى.\n\n## بيظهر إزاى؟\n- نزيف فى المخ\n- تشنجات\n- صداع مستمر\n- أو بالصدفة فى رنين\n\n## التشخيص\nالرنين بيكشفه، وقسطرة المخ التشخيصية بترسم خريطة دقيقة للشرايين اللى بتغذيه والأوردة اللى بتصرفه.\n\n## طرق العلاج\n- القسطرة المخية: سد الأوعية المغذية بمادة لاصقة من جوه\n- الجراحة: استئصال التشوه\n- الإشعاع الموجه\n- وأحيانًا المتابعة بس\n\nغالبًا القرار بيتاخد فى فريق، وأحيانًا بنجمع أكتر من طريقة. كل حالة ليها تفاصيلها.",
    body_en: "Normally blood passes from arteries into tiny capillaries and then into veins. In an arteriovenous malformation (AVM) a tangle of vessels connects arteries straight to veins, so the pressure inside it is high.\n\n## How does it show?\n- A brain bleed\n- Seizures\n- Persistent headache\n- Or by chance on an MRI\n\n## Diagnosis\nMRI finds it, and diagnostic brain angiography draws an exact map of the arteries feeding it and the veins draining it.\n\n## Treatment options\n- Catheter: blocking the feeding vessels with a glue-like material from inside\n- Surgery: removing the malformation\n- Focused radiation\n- Sometimes observation alone\n\nThe decision is usually made by a team, and methods are sometimes combined. Every case has its own details.",
    published_on: '2027-03-25',
  },
  {
    slug: 'aneurysm-coiling-or-clipping',
    category_ar: "تمدد الشرايين",
    category_en: "Aneurysm",
    title_ar: "علاج تمدد شرايين المخ: القسطرة المخية ولا الجراحة؟",
    title_en: "Treating a brain aneurysm: catheter or surgery?",
    excerpt_ar: "فيه طريقتين أساسيين: سد التمدد من جوه بالقسطرة المخية، أو تقفيله بمشبك جراحى.",
    excerpt_en: "There are two main ways: sealing the aneurysm from inside by catheter, or closing it with a surgical clip.",
    body_ar: "لما الفريق يقرر إن التمدد محتاج علاج، السؤال الجاى: بأنهى طريقة؟\n\n## العلاج بالقسطرة المخية\n- أنبوبة رفيعة بتوصل للتمدد من شريان الفخد أو الرسغ\n- بيتملى بلفايف دقيقة (coils)، وأحيانًا مع دعامة أو دعامة محولة للتدفق\n- مفيش فتح للجمجمة، والإقامة فى المستشفى غالبًا أقصر\n\n## الجراحة\n- فتح جزء صغير من الجمجمة وتركيب مشبك على رقبة التمدد\n- مناسبة لأشكال وأماكن معينة\n\n## القرار بيعتمد على\n- شكل التمدد ومكانه وحجم رقبته\n- سن المريض وحالته\n- هل حصل نزيف ولا لأ\n\nالمتابعة بعد العلاج مهمة فى الطريقتين، غالبًا بأشعة بعد شهور. الدكتور بيشرح الاختيارات المناسبة لحالتك بالتفصيل.",
    body_en: "Once the team decides an aneurysm needs treatment, the next question is how.\n\n## Catheter treatment (endovascular)\n- A thin tube reaches the aneurysm from the groin or wrist\n- It is filled with fine coils, sometimes with a stent or a flow-diverting stent\n- No opening of the skull, and the hospital stay is usually shorter\n\n## Surgery\n- A small opening in the skull and a clip placed across the neck of the aneurysm\n- Suits certain shapes and locations\n\n## The decision depends on\n- The aneurysm's shape, location and neck size\n- The patient's age and condition\n- Whether it has bled\n\nFollow-up after treatment matters with both methods, usually with imaging months later. The doctor explains the options that fit your case in detail.",
    published_on: '2027-04-10',
  },
  {
    slug: 'vertigo-brain-or-ear',
    category_ar: "الدوخة",
    category_en: "Dizziness",
    title_ar: "الدوخة: من الودن ولا من المخ؟",
    title_en: "Dizziness: from the ear or the brain?",
    excerpt_ar: "أغلب الدوخة سببها الأذن الداخلية، لكن فيه علامات بتقول لازم نفحص المخ.",
    excerpt_en: "Most dizziness comes from the inner ear, but some signs mean the brain must be checked.",
    body_ar: "الدوخة كلمة بنقولها على حاجات كتير: لف، عدم اتزان، أو إحساس بإغماء. ومعرفة النوع بتساعد نوصل للسبب.\n\n## دوخة غالبًا من الودن\n- لف شديد مع تحريك الراس أو التقلب فى السرير، وبيروح فى أقل من دقيقة\n- دوخة مع طنين أو ضعف سمع\n- غثيان وترجيع من غير أعراض تانية\n\n## علامات بتقول نفحص المخ\n- دوخة مع زغللة أو رؤية مزدوجة\n- تقل فى الكلام أو صعوبة بلع\n- ضعف أو تنميل فى ناحية\n- مش قادر تقف أو تمشى خالص\n- صداع جديد شديد مع الدوخة\n\nالعلامات دى ممكن تكون جلطة فى مؤخرة المخ وتحتاج طوارئ.\n\n## الكشف\nفحص عصبى، اختبارات للاتزان وحركة العين، ورنين لو فيه شك. وأنواع كتير من دوخة الودن ليها مناورات بسيطة بتعالجها فى العيادة.",
    body_en: "Dizziness is a word for many things: spinning, unsteadiness or feeling faint. Knowing which helps find the cause.\n\n## Dizziness that is usually from the ear\n- Strong spinning when moving the head or turning in bed, gone within a minute\n- Dizziness with ringing or hearing loss\n- Nausea and vomiting with no other symptoms\n\n## Signs that the brain should be checked\n- Dizziness with blurred or double vision\n- Slurred speech or difficulty swallowing\n- Weakness or numbness on one side\n- Being unable to stand or walk at all\n- A new severe headache with the dizziness\n\nThese can be a stroke at the back of the brain and need the emergency room.\n\n## The examination\nA neurological exam, balance and eye-movement tests, and an MRI if there is doubt. Many types of ear dizziness have simple manoeuvres that treat them in the clinic.",
    published_on: '2027-04-25',
  },
  {
    slug: 'migraine-triggers',
    category_ar: "الصداع",
    category_en: "Headache",
    title_ar: "الصداع النصفى: اعرف اللى بيهيجه وإمتى تحتاج علاج وقائى",
    title_en: "Migraine: know your triggers and when you need preventive treatment",
    excerpt_ar: "الصداع النصفى مرض حقيقى وليه علاج. معرفة المحفزات نص الطريق.",
    excerpt_en: "Migraine is a real illness with real treatment. Knowing your triggers is half the way.",
    body_ar: "الصداع النصفى مش مجرد صداع جامد. هو نوبات بتيجى بشكل متكرر، غالبًا فى ناحية واحدة، ومعاها غثيان وحساسية من النور والصوت، وأحيانًا زغللة قبل النوبة.\n\n## محفزات شائعة\n- قلة النوم أو النوم الزيادة\n- الجوع وتأخير الوجبات\n- التوتر\n- بعض الأكلات: الشوكولاتة، الجبن القديمة، المصنعات\n- الكافيين الكتير أو التوقف المفاجئ عنه\n- الدورة الشهرية عند الستات\n\n## نصيحة\nاكتب مفكرة صداع شهر: إمتى، قد إيه، أكلت إيه، نمت كام ساعة. هتساعدك وتساعد الدكتور.\n\n## إمتى تحتاج علاج وقائى؟\n- نوبات 4 مرات أو أكتر فى الشهر\n- نوبات بتعطلك عن الشغل أو الدراسة\n- بتاخد مسكنات أكتر من 10 أيام فى الشهر\n\nكتر المسكنات نفسه ممكن يعمل صداع مزمن، فمتزودهاش من نفسك.",
    body_en: "Migraine is not just a bad headache. It comes in repeated attacks, often on one side, with nausea and sensitivity to light and sound, and sometimes visual disturbance before the attack.\n\n## Common triggers\n- Too little or too much sleep\n- Hunger and delayed meals\n- Stress\n- Some foods: chocolate, aged cheese, processed meats\n- Too much caffeine, or stopping it suddenly\n- Periods in women\n\n## A tip\nKeep a headache diary for a month: when, how bad, what you ate, how many hours you slept. It helps you and the doctor.\n\n## When do you need preventive treatment?\n- 4 or more attacks a month\n- Attacks that keep you from work or study\n- Taking painkillers on more than 10 days a month\n\nOverusing painkillers can itself cause a daily headache, so do not increase them on your own.",
    published_on: '2027-05-10',
  },
  {
    slug: 'teen-headaches-exam-season',
    category_ar: "الصداع",
    category_en: "Headache",
    title_ar: "صداع المذاكرة والامتحانات عند الشباب",
    title_en: "Headaches in teenagers during exam season",
    excerpt_ar: "السهر والشاشات وقلة المية بيعملوا صداع، لكن فيه علامات متستاهلش تستنى.",
    excerpt_en: "Late nights, screens and too little water cause headaches, but some signs should not wait.",
    body_ar: "فى موسم الامتحانات، شكوى الصداع بتزيد جدًا عند الطلبة. وأغلبها صداع توتر أو صداع نصفى بيزيد مع الضغط.\n\n## أسباب شائعة\n- السهر وقلة النوم\n- ساعات طويلة قدام الشاشة\n- قلة المية وتفويت الفطار\n- الكافيين ومشروبات الطاقة\n- قعدة غلط بتشد الرقبة\n\n## اللى بيساعد\n- 8 ساعات نوم على الأقل\n- راحة 10 دقايق كل ساعة مذاكرة\n- مية كفاية وفطار كل يوم\n- نظارة لو النظر محتاج\n- تقليل مشروبات الطاقة\n\n## اتحرك بسرعة لو\n- الصداع بيصحى الطالب من النوم أو بيزيد كل يوم\n- معاه ترجيع الصبح\n- زغللة أو ضعف أو تغيير فى التصرفات\n- بعد خبطة فى الراس\n\nكشف عصبى بسيط بيطمن الأهل وبيحدد إذا كان محتاج أشعة ولا لأ.",
    body_en: "In exam season, headache complaints rise sharply among students. Most are tension headaches or migraine made worse by stress.\n\n## Common causes\n- Late nights and too little sleep\n- Long hours in front of screens\n- Too little water and skipping breakfast\n- Caffeine and energy drinks\n- Poor posture straining the neck\n\n## What helps\n- At least 8 hours of sleep\n- A 10-minute break every hour of study\n- Enough water and breakfast every day\n- Glasses if eyesight needs them\n- Fewer energy drinks\n\n## Act quickly if\n- The headache wakes the student or gets worse every day\n- It comes with morning vomiting\n- There is blurred vision, weakness or a change in behaviour\n- It follows a blow to the head\n\nA simple neurological examination reassures the family and decides whether imaging is needed.",
    published_on: '2027-05-25',
  },
  {
    slug: 'summer-heat-stroke-elderly',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "الحر والجفاف عند كبار السن: خطر على المخ كمان",
    title_en: "Heat and dehydration in older people: a risk for the brain too",
    excerpt_ar: "الجفاف بيخلى الدم أتقل وبيوطى الضغط فجأة، وده ممكن يزود الجلطات والتوهان.",
    excerpt_en: "Dehydration thickens the blood and drops blood pressure suddenly, which can raise stroke risk and confusion.",
    body_ar: "كبار السن إحساسهم بالعطش أقل، وكتير منهم على أدوية مدرة للبول أو أدوية ضغط. فى الحر ده بيخليهم أكتر عرضة للجفاف.\n\n## الجفاف بيأثر على المخ إزاى؟\n- الدم بيبقى أتقل، فخطر الجلطة بيزيد\n- الضغط ممكن يوطى فجأة، فتحصل دوخة أو وقوع\n- توهان ولخبطة ممكن تتلخبط مع جلطة\n\n## علامات الجفاف\n- بول قليل وغامق\n- بُق ناشف\n- دوخة لما يقوم\n- توهان أو نعاس غير معتاد\n\n## نصايح للأسرة\n- كوباية مية كل ساعة أو ساعتين حتى من غير عطش\n- أكل فيه مية: بطيخ، خيار، شوربة\n- البيت بارد قدر الإمكان، وبلاش خروج وقت الضهر\n- راجع مع الدكتور جرعات المدرات فى الصيف\n\nلو ظهر ضعف فى ناحية أو تقل فى الكلام، ده مش جفاف وبس: طوارئ فورًا.",
    body_en: "Older people feel thirst less, and many take diuretics or blood pressure medicines. In the heat this makes them more prone to dehydration.\n\n## How does dehydration affect the brain?\n- The blood gets thicker, so stroke risk rises\n- Blood pressure can drop suddenly, causing dizziness or falls\n- Confusion can be mistaken for, or hide, a stroke\n\n## Signs of dehydration\n- Little, dark urine\n- A dry mouth\n- Dizziness on standing\n- Unusual confusion or sleepiness\n\n## Tips for the family\n- A glass of water every one or two hours, even without thirst\n- Watery foods: watermelon, cucumber, soup\n- Keep the house as cool as possible and avoid going out at midday\n- Review diuretic doses with the doctor in summer\n\nWeakness on one side or slurred speech is not just dehydration: it is an emergency.",
    published_on: '2027-06-10',
  },
  {
    slug: 'numbness-tingling-hands-feet',
    category_ar: "الأعصاب",
    category_en: "Nerves",
    title_ar: "تنميل وشكشكة فى الإيدين والرجلين: إيه السبب؟",
    title_en: "Numbness and tingling in the hands and feet: what causes it?",
    excerpt_ar: "من نقص الفيتامينات للسكر لضغط على عصب. التشخيص الصح بيبدأ بأسئلة بسيطة.",
    excerpt_en: "From vitamin deficiency to diabetes to a trapped nerve. The right diagnosis starts with simple questions.",
    body_ar: "التنميل من الشكاوى اللى بنسمعها كتير، وأسبابه متنوعة جدًا.\n\n## أسباب شائعة\n- السكر: بيأثر على أعصاب الرجلين الأول\n- نقص فيتامين ب12، خصوصًا مع بعض أدوية السكر والمعدة\n- ضغط على عصب الرسغ (تنميل الصوابع بالليل)\n- انزلاق غضروفى فى الرقبة أو الضهر\n- الغدة الدرقية\n\n## علامات محتاجة كشف سريع\n- تنميل مفاجئ فى ناحية واحدة من الجسم، ده ممكن يكون جلطة\n- ضعف بيزيد فى الرجلين\n- مشاكل فى التحكم فى البول\n\n## الكشف\nفحص عصبى، تحاليل (سكر، ب12، غدة)، وأحيانًا رسم أعصاب وعضلات أو رنين.\n\nالعلاج على حسب السبب، وكتير من الحالات بتتحسن لما السبب يتعالج بدرى.",
    body_en: "Numbness is a very common complaint, and it has many causes.\n\n## Common causes\n- Diabetes, which affects the nerves of the feet first\n- Vitamin B12 deficiency, especially with some diabetes and stomach medicines\n- A trapped nerve at the wrist (fingers going numb at night)\n- A slipped disc in the neck or back\n- Thyroid problems\n\n## Signs that need a prompt visit\n- Sudden numbness on one side of the body, which can be a stroke\n- Weakness in the legs that is getting worse\n- Problems controlling the bladder\n\n## The examination\nA neurological exam, blood tests (sugar, B12, thyroid), and sometimes nerve conduction studies or an MRI.\n\nTreatment depends on the cause, and many cases improve when the cause is treated early.",
    published_on: '2027-06-25',
  },
  {
    slug: 'stroke-rehab-first-months',
    category_ar: "التعافى",
    category_en: "Recovery",
    title_ar: "بعد الجلطة: أول 3 شهور هى الأهم فى التأهيل",
    title_en: "After a stroke: the first three months matter most for rehabilitation",
    excerpt_ar: "المخ بيقدر يتعلم من جديد، وأكبر تحسن بيحصل فى الشهور الأولى مع التأهيل المنتظم.",
    excerpt_en: "The brain can relearn, and the biggest improvement happens in the first months with regular rehabilitation.",
    body_ar: "بعد الخروج من المستشفى، رحلة التعافى بتبدأ فى البيت. المخ عنده قدرة إنه يعيد تنظيم نفسه، والقدرة دى أعلى ما تكون فى الأسابيع والشهور الأولى.\n\n## التأهيل بيشمل\n- علاج طبيعى للحركة والمشى والاتزان\n- علاج وظيفى للإيد ومهارات الحياة اليومية\n- تخاطب للكلام والبلع\n\n## دور الأسرة\n- شجع المريض يعمل حاجاته بنفسه قدر الإمكان\n- تمارين يومية حتى لو قصيرة\n- خد بالك من الاكتئاب، شائع بعد الجلطة وليه علاج\n- البيت آمن: بلاش سجاد سايب، وإضاءة كويسة بالليل\n\n## منع جلطة تانية\n- الأدوية كل يوم\n- ظبط الضغط والسكر والدهون\n- بطّل تدخين\n- متابعة منتظمة مع الدكتور\n\nكل مريض ليه سرعة تحسن مختلفة. الصبر والاستمرار بيفرقوا جدًا.",
    body_en: "After leaving hospital, recovery begins at home. The brain can reorganise itself, and this ability is strongest in the first weeks and months.\n\n## Rehabilitation includes\n- Physiotherapy for movement, walking and balance\n- Occupational therapy for the hand and daily-living skills\n- Speech therapy for speech and swallowing\n\n## The family's role\n- Encourage the patient to do things for themselves as much as possible\n- Daily exercises, even short ones\n- Watch for depression; it is common after a stroke and treatable\n- Make the home safe: no loose rugs, and good lighting at night\n\n## Preventing another stroke\n- Medicines every day\n- Control of blood pressure, sugar and cholesterol\n- Stop smoking\n- Regular follow-up with the doctor\n\nEvery patient improves at a different pace. Patience and persistence make a big difference.",
    published_on: '2027-07-10',
  },
  {
    slug: 'carotid-stenting-what-to-expect',
    category_ar: "شرايين الرقبة",
    category_en: "Carotid",
    title_ar: "دعامة شريان الرقبة: إيه اللى بيحصل قبل وأثناء وبعد؟",
    title_en: "Carotid stenting: before, during and after",
    excerpt_ar: "لما ضيق شريان الرقبة يكون شديد، الدعامة بتفتحه من جوه. هنا الخطوات ببساطة.",
    excerpt_en: "When a neck artery is severely narrowed, a stent opens it from inside. Here are the steps, simply.",
    body_ar: "دعامة الشريان السباتى بتتعمل عشان تقلل خطر الجلطة لما الضيق يكون شديد، خصوصًا لو كان عمل أعراض قبل كده.\n\n## قبلها\n- دوبلر وأشعة بالصبغة أو قسطرة مخية تشخيصية لتحديد الضيق بالظبط\n- أدوية مضادة للصفايح قبلها بأيام\n- مراجعة وظايف الكلى والأدوية\n\n## أثناءها\n- المريض غالبًا صاحى مع بنج موضعى\n- أنبوبة رفيعة من شريان الفخد أو الرسغ لحد الرقبة\n- فلتر صغير بيحمى المخ، وبعدين الدعامة بتتفتح مكان الضيق\n\n## بعدها\n- ملاحظة يوم تقريبًا\n- أدوية مضادة للصفايح لفترة بيحددها الدكتور، متوقفهاش من نفسك\n- دوبلر متابعة بعد شهور\n\nالقرار بين الدعامة والجراحة والعلاج بالأدوية بس بيعتمد على شكل الضيق وحالة المريض. الدكتور بيشرح ده بالتفصيل.",
    body_en: "A carotid stent is placed to lower the risk of stroke when narrowing is severe, especially if it has already caused symptoms.\n\n## Before\n- A Doppler and a contrast scan or diagnostic angiogram to measure the narrowing exactly\n- Antiplatelet medicines for some days beforehand\n- A review of kidney function and medicines\n\n## During\n- The patient is usually awake with local anaesthetic\n- A thin tube travels from the groin or wrist up to the neck\n- A small filter protects the brain, then the stent is opened across the narrowing\n\n## After\n- About a day of observation\n- Antiplatelet medicines for a period set by the doctor; do not stop them yourself\n- A follow-up Doppler months later\n\nThe choice between stenting, surgery and medicines alone depends on the narrowing and the patient. The doctor explains this in detail.",
    published_on: '2027-07-25',
  },
  {
    slug: 'brain-mri-or-ct',
    category_ar: "الأشعة",
    category_en: "Imaging",
    title_ar: "رنين ولا مقطعية على المخ؟ الفرق ببساطة",
    title_en: "Brain MRI or CT? The difference, simply",
    excerpt_ar: "كل أشعة ليها وقتها. المقطعية أسرع فى الطوارئ، والرنين أدق فى تفاصيل كتير.",
    excerpt_en: "Each scan has its moment. CT is faster in emergencies; MRI shows more detail in many cases.",
    body_ar: "الأهل كتير بيسألوا: ليه الدكتور طلب مقطعية مش رنين، أو العكس؟\n\n## الأشعة المقطعية (CT)\n- سريعة جدًا، دقايق\n- ممتازة لكشف النزيف\n- أول أشعة فى طوارئ الجلطات\n- فيها إشعاع بسيط\n\n## الرنين المغناطيسى (MRI)\n- أدق فى كشف الجلطات الصغيرة والبدرية\n- بيوضح الأورام والتصلب المتعدد والتشوهات\n- أطول، وصوته عالى\n- مفيهوش إشعاع، لكن ممنوع مع بعض الأجهزة المعدنية\n\n## أشعة الشرايين\n- مقطعية أو رنين على الشرايين بتوضح التمددات والضيق\n- القسطرة المخية التشخيصية لسه الأدق لما نحتاج قرار علاج\n\nهات كل الأشعة القديمة معاك على CD والتقارير، المقارنة بتفرق كتير فى القرار.",
    body_en: "Families often ask why the doctor ordered a CT and not an MRI, or the other way round.\n\n## CT scan\n- Very fast, a few minutes\n- Excellent for finding bleeding\n- The first scan in stroke emergencies\n- Involves a small dose of radiation\n\n## MRI\n- More precise for small and early strokes\n- Shows tumours, multiple sclerosis and malformations\n- Takes longer and is noisy\n- No radiation, but not allowed with some metal devices\n\n## Artery imaging\n- CT or MR angiography shows aneurysms and narrowing\n- Diagnostic catheter angiography is still the most precise when a treatment decision is needed\n\nBring all your previous scans on CD with their reports; comparison makes a real difference to the decision.",
    published_on: '2027-08-10',
  },
  {
    slug: 'atrial-fibrillation-and-stroke',
    category_ar: "الوقاية",
    category_en: "Prevention",
    title_ar: "رجفان الأذين والجلطات: ليه أدوية السيولة مهمة؟",
    title_en: "Atrial fibrillation and stroke: why blood thinners matter",
    excerpt_ar: "عدم انتظام ضربات القلب ده بيكوّن جلطات ممكن تروح للمخ. الوقاية فعالة جدًا.",
    excerpt_en: "This irregular heartbeat forms clots that can travel to the brain. Prevention works very well.",
    body_ar: "الرجفان الأذينى يعنى إن الأذين فى القلب مش بينقبض بانتظام، فالدم بيقف فى جزء منه وممكن يعمل جلطة. الجلطة دى لو اتحركت ممكن تسد شريان كبير فى المخ.\n\n## علامات ممكن تنبهك\n- خفقان أو ضربات قلب مش منتظمة\n- نهجان أو تعب مع مجهود بسيط\n- وكتير من غير أى أعراض، وبيتكشف فى رسم قلب\n\n## الوقاية\n- أدوية السيولة بتقلل خطر الجلطة بشكل كبير\n- الدكتور بيحسب الخطر على حسب السن والضغط والسكر وجلطة سابقة\n- متوقفش الدوا من نفسك حتى قبل خلع ضرس أو عملية، اسأل الأول\n\n## لو عندك جلطة سابقة\nرسم قلب أو هولتر لمدة أطول بيبقى مهم عشان نشوف هل الرجفان هو السبب.\n\nقيس النبض بنفسك: لو حاسس إنه مش منتظم، اعمل رسم قلب.",
    body_en: "In atrial fibrillation the heart's upper chamber does not contract regularly, so blood pools in part of it and can form a clot. If that clot moves it can block a large brain artery.\n\n## Signs that may alert you\n- Palpitations or an irregular heartbeat\n- Breathlessness or tiredness with little effort\n- Often no symptoms at all, found on an ECG\n\n## Prevention\n- Blood thinners greatly reduce the risk of stroke\n- The doctor estimates the risk from age, blood pressure, diabetes and any previous stroke\n- Do not stop the medicine yourself, even before a tooth extraction or surgery; ask first\n\n## After a stroke\nA longer ECG or Holter monitor matters to see whether atrial fibrillation was the cause.\n\nFeel your own pulse: if it seems irregular, get an ECG.",
    published_on: '2027-08-25',
  },
  {
    slug: 'pulsatile-tinnitus-dural-fistula',
    category_ar: "التشوهات الشريانية",
    category_en: "AVM",
    title_ar: "صوت نبض فى الودن: ساعات السبب فى أوعية المخ",
    title_en: "Hearing your pulse in your ear: sometimes the cause is in the brain's vessels",
    excerpt_ar: "الطنين اللى ماشى مع ضربات القلب يستاهل كشف، لأن أحيانًا سببه ناسور شريانى وريدى.",
    excerpt_en: "Ringing that beats with your heart deserves a check, because it is sometimes caused by an arteriovenous fistula.",
    body_ar: "أغلب الطنين صفير ثابت سببه الودن. لكن لو الصوت ماشى مع ضربات قلبك، زى \"وش وش\" مع كل نبضة، ده اسمه طنين نابض، وليه أسباب مختلفة.\n\n## أسباب ممكنة\n- ناسور شريانى وريدى فى أغشية المخ (Dural AV fistula)\n- ضيق فى أحد أوردة المخ\n- ضيق فى شريان الرقبة\n- أسباب فى الودن نفسها\n\n## إمتى تستعجل؟\n- الصوت بدأ جديد وبيزيد\n- معاه صداع أو زغللة\n- ضعف أو تشنجات\n\n## التشخيص\nكشف، ورنين على المخ والأوعية، وأحيانًا قسطرة مخية تشخيصية عشان نشوف الوصلات الغلط بدقة.\n\n## العلاج\nلو السبب ناسور، كتير من الحالات بتتعالج بالقسطرة المخية بسد الوصلة من جوه. القرار على حسب نوع الناسور وخطورته.",
    body_en: "Most tinnitus is a steady whistle from the ear. But if the sound beats with your heart, a \"whoosh\" with each pulse, it is called pulsatile tinnitus and has different causes.\n\n## Possible causes\n- A dural arteriovenous fistula in the brain's coverings\n- A narrowed brain vein\n- A narrowed neck artery\n- Causes in the ear itself\n\n## When to hurry\n- The sound is new and getting louder\n- It comes with headache or blurred vision\n- Weakness or seizures\n\n## Diagnosis\nAn examination, MRI of the brain and its vessels, and sometimes diagnostic angiography to see abnormal connections precisely.\n\n## Treatment\nIf the cause is a fistula, many cases are treated by catheter, closing the connection from inside. The decision depends on the fistula's type and risk.",
    published_on: '2027-09-10',
  },
  {
    slug: 'snoring-sleep-apnoea-stroke',
    category_ar: "الوقاية",
    category_en: "Prevention",
    title_ar: "الشخير وانقطاع النفس أثناء النوم: علاقتهم بالجلطات",
    title_en: "Snoring and sleep apnoea: the link with stroke",
    excerpt_ar: "انقطاع النفس بيرفع الضغط وبيزود خطر الجلطات. العلاج متاح وبيفرق.",
    excerpt_en: "Sleep apnoea raises blood pressure and stroke risk. Treatment is available and makes a difference.",
    body_ar: "الشخير العالى مع وقفات فى النفس بالليل ممكن يكون انقطاع النفس الانسدادى أثناء النوم. ومش مجرد إزعاج للى جنبك.\n\n## ليه مهم للمخ؟\n- بيرفع الضغط، خصوصًا بالليل والصبح\n- بيزود خطر الرجفان الأذينى\n- مرتبط بزيادة خطر الجلطات\n- بيأثر على التركيز والذاكرة\n\n## علامات\n- شخير عالى ووقفات فى النفس بيلاحظها اللى جنبك\n- صحيان مخنوق\n- صداع الصبح\n- نعاس شديد بالنهار، حتى وانت سايق\n\n## العلاج\n- خسارة الوزن بتفرق جدًا\n- جهاز ضغط هوا أثناء النوم (CPAP) فى الحالات المتوسطة والشديدة\n- النوم على الجنب وتقليل المنومات\n\nلو حصلك جلطة قبل كده وبتشخر، اسأل الدكتور عن دراسة نوم.",
    body_en: "Loud snoring with pauses in breathing at night may be obstructive sleep apnoea. It is more than a nuisance for whoever sleeps next to you.\n\n## Why does it matter for the brain?\n- It raises blood pressure, especially at night and in the morning\n- It increases the risk of atrial fibrillation\n- It is linked with a higher risk of stroke\n- It affects concentration and memory\n\n## Signs\n- Loud snoring and breathing pauses noticed by a partner\n- Waking up gasping\n- Morning headaches\n- Strong daytime sleepiness, even while driving\n\n## Treatment\n- Weight loss makes a big difference\n- A CPAP machine during sleep for moderate and severe cases\n- Sleeping on your side and avoiding sleeping pills\n\nIf you have had a stroke and you snore, ask the doctor about a sleep study.",
    published_on: '2027-09-25',
  },
  {
    slug: 'world-stroke-day-be-fast',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "اليوم العالمى للجلطات: اعرف العلامات فى 5 ثوانى",
    title_en: "World Stroke Day: know the signs in 5 seconds",
    excerpt_ar: "الاتزان، العين، الوش، الدراع، الكلام، والوقت. علامات بسيطة ممكن تنقذ حياة.",
    excerpt_en: "Balance, eyes, face, arm, speech, time. Simple signs that can save a life.",
    body_ar: "فى 29 أكتوبر من كل سنة بنفكّر الناس إن الجلطة طوارئ، وإن السرعة بتحافظ على المخ.\n\n## العلامات (BE FAST)\n- الاتزان: دوخة أو عدم اتزان مفاجئ\n- العين: زغللة أو فقدان نظر مفاجئ فى عين أو الاتنين\n- الوش: ناحية من الوش مايلة لما يبتسم\n- الدراع: دراع بيقع لما يرفع الاتنين\n- الكلام: تقل أو لخبطة أو مش فاهم الكلام\n- الوقت: اطلب الإسعاف فورًا واكتب الساعة\n\n## غلطات شائعة\n- يستنوا الأعراض تروح\n- يدوا المريض أكل أو مية أو دوا\n- يروحوا مستشفى مفيهاش أشعة أو قسطرة مخية\n\n## شارك المعلومة\nابعت العلامات دى لأهلك وجيرانك، خصوصًا اللى عندهم كبار سن. ممكن تكون سبب فى إنقاذ حد.",
    body_en: "Every 29 October we remind people that stroke is an emergency and that speed protects the brain.\n\n## The signs (BE FAST)\n- Balance: sudden dizziness or loss of balance\n- Eyes: sudden blurred vision or loss of sight in one or both eyes\n- Face: one side of the face droops when smiling\n- Arm: one arm drifts down when both are raised\n- Speech: slurred, muddled, or not understanding speech\n- Time: call an ambulance at once and note the time\n\n## Common mistakes\n- Waiting for the symptoms to pass\n- Giving the patient food, water or medicine\n- Going to a hospital without scans or catheterization\n\n## Share it\nSend these signs to your family and neighbours, especially those caring for older relatives. You might help save someone.",
    published_on: '2027-10-10',
  },
  {
    slug: 'questions-before-catheter-procedure',
    category_ar: "زيارتك",
    category_en: "Your visit",
    title_ar: "أسئلة تسألها للدكتور قبل أى قسطرة مخية",
    title_en: "Questions to ask the doctor before any brain catheter procedure",
    excerpt_ar: "الفهم بيقلل القلق. قايمة أسئلة بسيطة تاخدها معاك.",
    excerpt_en: "Understanding reduces worry. A simple list of questions to take with you.",
    body_ar: "القرار بأى إجراء على شرايين المخ قرار مهم، ومن حقك ومن حق أهلك تفهموا كل حاجة.\n\n## أسئلة مقترحة\n- ليه الإجراء ده محتاجينه دلوقتى؟\n- إيه البدائل، وإيه اللى يحصل لو استنينا؟\n- هيتعمل إزاى، وهكون صاحى ولا لأ؟\n- إيه المخاطر المتوقعة فى حالتى أنا؟\n- هقعد فى المستشفى قد إيه؟\n- إيه الأدوية اللى أوقفها أو أكمّلها قبلها؟\n- إمتى أرجع لشغلى وأسوق؟\n- المتابعة هتبقى إزاى وكل قد إيه؟\n\n## هات معاك\n- كل الأشعة على CD والتقارير\n- قايمة الأدوية\n- التحاليل الأخيرة، خصوصًا وظايف الكلى\n- حد من الأسرة يسمع معاك\n\nالدكتور بيقعد مع المريض وأهله ويشرح، ومفيش سؤال صغير.",
    body_en: "Any decision about a procedure on the brain's arteries is important, and you and your family have every right to understand it fully.\n\n## Suggested questions\n- Why is this procedure needed now?\n- What are the alternatives, and what happens if we wait?\n- How will it be done, and will I be awake?\n- What are the expected risks in my case?\n- How long will I stay in hospital?\n- Which medicines should I stop or continue beforehand?\n- When can I go back to work and drive?\n- What will follow-up look like, and how often?\n\n## Bring with you\n- All scans on CD with their reports\n- Your medicine list\n- Recent blood tests, especially kidney function\n- A family member to listen with you\n\nThe doctor sits with the patient and family to explain, and no question is too small.",
    published_on: '2027-10-25',
  },
  {
    slug: 'diabetes-brain-and-nerves',
    category_ar: "الأعصاب",
    category_en: "Nerves",
    title_ar: "السكر والمخ والأعصاب: ليه الظبط بيفرق",
    title_en: "Diabetes, the brain and the nerves: why control matters",
    excerpt_ar: "السكر بيضاعف خطر الجلطات وبيأثر على الأعصاب الطرفية. الخبر الكويس إن الظبط بيحمى.",
    excerpt_en: "Diabetes doubles stroke risk and affects the peripheral nerves. The good news is that control protects.",
    body_ar: "بمناسبة اليوم العالمى للسكر فى نوفمبر، مهم نفتكر إن السكر مش مرض البنكرياس بس. هو بيأثر على الشرايين والأعصاب فى الجسم كله.\n\n## على المخ\n- خطر الجلطات أعلى عند مرضى السكر\n- الجلطات الصغيرة المتكررة ممكن تأثر على الذاكرة\n- هبوط السكر الشديد ممكن يعمل أعراض شبه الجلطة\n\n## على الأعصاب\n- تنميل وحرقان فى الرجلين، خصوصًا بالليل\n- ضعف الإحساس، فالجروح ممكن متتحسش\n- أحيانًا دوخة لما يقوم بسبب أعصاب الضغط\n\n## اللى بيحمى\n- سكر تراكمى فى الهدف اللى بيحدده الدكتور\n- ظبط الضغط والدهون\n- مشى يومى\n- فحص الرجلين كل يوم\n- فيتامين ب12 لو ناقص\n\nكشف أعصاب دورى بيكشف التأثير بدرى قبل ما يزيد.",
    body_en: "For World Diabetes Day in November, it is worth remembering that diabetes is not only a pancreas disease. It affects arteries and nerves throughout the body.\n\n## On the brain\n- Stroke risk is higher in people with diabetes\n- Repeated small strokes can affect memory\n- Severe low sugar can cause stroke-like symptoms\n\n## On the nerves\n- Numbness and burning in the feet, especially at night\n- Reduced feeling, so wounds may go unnoticed\n- Sometimes dizziness on standing, from damage to the nerves that control blood pressure\n\n## What protects\n- HbA1c within the target your doctor sets\n- Control of blood pressure and cholesterol\n- A daily walk\n- Checking your feet every day\n- Vitamin B12 if it is low\n\nA regular nerve check finds changes early, before they progress.",
    published_on: '2027-11-10',
  },
  {
    slug: 'memory-ageing-or-dementia',
    category_ar: "الذاكرة",
    category_en: "Memory",
    title_ar: "النسيان: كبر سن عادى ولا بداية مشكلة؟",
    title_en: "Forgetfulness: normal ageing or the start of a problem?",
    excerpt_ar: "نسيان مكان المفاتيح عادى. لكن فيه علامات بتقول لازم كشف.",
    excerpt_en: "Forgetting where you left the keys is normal. But some signs mean a check is needed.",
    body_ar: "مع السن الذاكرة بتبقى أبطأ شوية، وده طبيعى. السؤال إمتى النسيان يبقى محتاج كشف؟\n\n## غالبًا طبيعى\n- تنسى اسم حد وتفتكره بعدين\n- تنسى مكان حاجة وتلاقيها\n- محتاج وقت أطول تتعلم حاجة جديدة\n\n## علامات تستاهل كشف\n- تكرار نفس السؤال كذا مرة فى اليوم\n- يتوه فى طريق متعود عليه\n- صعوبة فى حاجات كان بيعملها عادى: الفلوس، الدوا، الطبخ\n- تغيير فى الشخصية أو العصبية\n- النسيان بيزيد بسرعة فى شهور\n\n## ليه الكشف مهم؟\nفيه أسباب للنسيان ليها علاج: نقص ب12، الغدة، الاكتئاب، بعض الأدوية، أو جلطات صغيرة. وحتى فى الخرف، التشخيص بدرى بيساعد الأسرة تخطط وتبدأ علاج.\n\nتعالى مع حد من الأسرة يحكى اللى لاحظه، ده بيفرق فى التقييم.",
    body_en: "With age, memory gets a little slower, and that is normal. The question is when forgetfulness needs a check.\n\n## Usually normal\n- Forgetting a name and remembering it later\n- Misplacing something and finding it\n- Needing longer to learn something new\n\n## Signs that deserve a check\n- Asking the same question several times a day\n- Getting lost on a familiar route\n- Difficulty with things done easily before: money, medicines, cooking\n- A change in personality or irritability\n- Forgetfulness getting quickly worse over months\n\n## Why the check matters\nSome causes of forgetfulness are treatable: low B12, thyroid problems, depression, some medicines, or small strokes. Even in dementia, an early diagnosis helps the family plan and start treatment.\n\nCome with a family member who can describe what they have noticed; it makes a difference to the assessment.",
    published_on: '2027-11-25',
  },
  {
    slug: 'cerebral-venous-thrombosis-young-women',
    category_ar: "الجلطات",
    category_en: "Stroke",
    title_ar: "جلطة أوردة المخ: صداع مختلف عند الشباب والستات",
    title_en: "Cerebral venous thrombosis: an unusual headache in young people and women",
    excerpt_ar: "نوع أقل شهرة من الجلطات، بيصيب أصغر سنًا، وأول علامة غالبًا صداع بيزيد.",
    excerpt_en: "A less-known type of stroke that affects younger people, and the first sign is often a worsening headache.",
    body_ar: "مش كل الجلطات فى الشرايين. أحيانًا الجلطة بتحصل فى الأوردة اللى بتصرّف الدم من المخ، وده بيحصل أكتر عند الشباب والستات.\n\n## عوامل بتزود الخطر\n- حبوب منع الحمل والهرمونات\n- الحمل وبعد الولادة\n- الجفاف الشديد\n- التهابات الودن والجيوب\n- بعض أمراض الدم\n\n## العلامات\n- صداع بيزيد على مدار أيام، وممكن مع ترجيع\n- زغللة\n- تشنجات\n- ضعف أو تنميل\n\n## التشخيص والعلاج\nرنين على أوردة المخ بيأكد التشخيص. العلاج الأساسى أدوية سيولة، وأغلب المرضى بيتحسنوا كويس مع العلاج بدرى. فى حالات قليلة بنحتاج قسطرة مخية.\n\nأى ست بعد الولادة أو على حبوب، عندها صداع جديد بيزيد: متستناش.",
    body_en: "Not every stroke is in an artery. Sometimes the clot forms in the veins that drain blood from the brain, and this happens more in young people and women.\n\n## Factors that raise the risk\n- Contraceptive pills and hormones\n- Pregnancy and the weeks after delivery\n- Severe dehydration\n- Ear and sinus infections\n- Some blood disorders\n\n## Signs\n- A headache that worsens over days, possibly with vomiting\n- Blurred vision\n- Seizures\n- Weakness or numbness\n\n## Diagnosis and treatment\nAn MRI of the brain's veins confirms the diagnosis. The main treatment is blood thinners, and most patients recover well with early treatment. A few need a catheter procedure.\n\nAny woman after childbirth or on the pill with a new, worsening headache should not wait.",
    published_on: '2027-12-10',
  },
  {
    slug: 'brain-health-new-year',
    category_ar: "الوقاية",
    category_en: "Prevention",
    title_ar: "صحة مخك فى السنة الجديدة: 7 عادات بسيطة",
    title_en: "Your brain health in the new year: 7 simple habits",
    excerpt_ar: "نفس العادات اللى بتحمى القلب بتحمى المخ من الجلطات وبتحافظ على الذاكرة.",
    excerpt_en: "The habits that protect the heart also protect the brain from stroke and help keep memory sharp.",
    body_ar: "أغلب الجلطات ممكن نقلل خطرها بعادات يومية بسيطة. اختار منهم اللى تقدر تبدأ بيه.\n\n## 7 عادات\n- اعرف أرقامك: الضغط والسكر والكوليسترول\n- بطّل تدخين، ده أقوى خطوة لحماية شرايين المخ\n- امشى نص ساعة أغلب الأيام\n- نام 7 ساعات، وعالج الشخير لو موجود\n- كُل خضار وسمك وزيت زيتون أكتر، وملح ومقليات أقل\n- خلى مخك شغال: قراءة، تعلم حاجة جديدة، علاقات اجتماعية\n- التزم بأدويتك ومتوقفهاش من نفسك\n\n## اعرف علامات الجلطة\nاتزان، عين، وش، دراع، كلام، وقت. وعلّمها لأهلك.\n\nكل سنة وانتم بخير وبصحة، من الدكتور أيمن السودانى وفريق العيادة.",
    body_en: "The risk of most strokes can be lowered with simple daily habits. Pick the ones you can start with.\n\n## 7 habits\n- Know your numbers: blood pressure, sugar and cholesterol\n- Stop smoking; it is the strongest step to protect the brain's arteries\n- Walk for half an hour on most days\n- Sleep 7 hours, and treat snoring if you have it\n- Eat more vegetables, fish and olive oil, and less salt and fried food\n- Keep your brain active: reading, learning something new, staying social\n- Take your medicines and never stop them on your own\n\n## Know the stroke signs\nBalance, eyes, face, arm, speech, time. Teach them to your family.\n\nHappy new year and good health from Dr. Ayman El-Sudany and the clinic team.",
    published_on: '2027-12-25',
  },
].map((a, i) => ({ ...a, image: '', enabled: true, sort: i + 1 }));
