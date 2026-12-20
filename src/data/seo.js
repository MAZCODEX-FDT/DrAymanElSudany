// Per-page SEO: title (the brand name is added after it), meta description (about 150 characters) and target keywords.
// The first keyword in each list is the page's primary keyword; the rest are secondary and should appear naturally in the copy.
// Rules: Arabic first, word-final ى, no prices, no promised results, no city or area names (the address lives on /contact only).
// `npm run seo:table` prints this file as the Markdown table in docs/SEO-KEYWORDS.md.

const e = (titleAr, titleEn, descAr, descEn, kwAr, kwEn) => ({
  title: { ar: titleAr, en: titleEn },
  description: { ar: descAr, en: descEn },
  keywords: { ar: kwAr, en: kwEn },
});

export const seoPages = {
  home: e(
    'استشارى مخ وأعصاب وقسطرة المخ',
    'Neurology & Brain Catheterization Consultant',
    'د. أيمن حسن السودانى، استشارى مخ وأعصاب وقسطرة المخ. دكتور بيسمعك، بيشرح لأهلك بلغة بسيطة، وبيرد عليك بسرعة.',
    'Dr. Ayman Hassan El-Sudany, consultant in neurology and brain catheterization. A doctor who listens, explains simply to your family, and replies fast.',
    ['دكتور مخ وأعصاب', 'استشارى مخ وأعصاب', 'قسطرة المخ', 'دكتور قسطرة مخية', 'د. أيمن السودانى'],
    ['neurologist', 'brain catheterization', 'neurointerventional consultant', 'Dr. Ayman El-Sudany']
  ),
  about: e(
    'عن د. أيمن السودانى',
    'About Dr. Ayman El-Sudany',
    'تعرف على د. أيمن السودانى، استشارى المخ والأعصاب وقسطرة المخ: خبرته، طريقته فى الشرح، وإزاى بيتابع كل حالة خطوة بخطوة.',
    'Meet Dr. Ayman El-Sudany, consultant in neurology and brain catheterization: his experience, how he explains, and how he follows each case step by step.',
    ['د. أيمن السودانى', 'دكتور أيمن السودانى مخ وأعصاب', 'استشارى قسطرة المخ', 'دكتور قسطرة المخ'],
    ['Dr. Ayman El-Sudany', 'neurointerventional specialist', 'brain catheterization doctor']
  ),
  procedures: e(
    'إجراءات قسطرة المخ والأعصاب',
    'Brain Catheterization Procedures',
    'كل إجراءات قسطرة المخ اللى بيعملها د. أيمن السودانى: القسطرة المخية التشخيصية، الدعامات، تمدد الشرايين، الجلطة الحادة والمزيد، بشرح بسيط لكل إجراء.',
    'Every brain catheterization procedure Dr. Ayman El-Sudany performs: diagnostic angiography, stenting, aneurysms, acute stroke and more, each explained simply.',
    ['قسطرة المخ', 'أنواع القسطرة المخية', 'القسطرة المخية التداخلية للمخ', 'علاج المخ بالقسطرة المخية'],
    ['brain catheterization procedures', 'neurointerventional procedures', 'endovascular neurosurgery']
  ),
  'for-doctors': e(
    'تحويل الحالات للأطباء',
    'Refer a Patient',
    'للأطباء: حوّل حالة لقسطرة المخ وانت مطمّن. تواصل مع المريض فى نفس اليوم، تقرير مكتوب كامل يرجعلك، والمريض بيرجع لمتابعته معاك.',
    'For doctors: refer a patient for brain catheterization. Same-day patient contact, a full written report back to you, and the patient returns to your care.',
    ['تحويل حالة قسطرة مخية', 'تحويل مريض لدكتور قسطرة مخية', 'استشارة قسطرة المخ للأطباء'],
    ['refer a patient neurointervention', 'brain angiography referral', 'neurointerventional referral']
  ),
  faq: e(
    'أسئلة شائعة عن قسطرة المخ',
    'Brain Catheterization FAQ',
    'إجابات واضحة عن قسطرة المخ: هل هى مؤلمة، مدة الإقامة، التجهيز قبلها، المتابعة بعدها، وإيه اللى بيحدد التكلفة.',
    'Clear answers about brain catheterization: does it hurt, how long you stay, how to prepare, follow-up afterwards, and what determines the cost.',
    ['هل قسطرة المخ خطيرة', 'قسطرة المخ بتاخد قد إيه', 'هل القسطرة المخية مؤلمة', 'تكلفة قسطرة المخ'],
    ['is brain angiography painful', 'brain catheterization recovery', 'cerebral angiography questions']
  ),
  contact: e(
    'تواصل مع العيادة',
    'Contact the Clinic',
    'تواصل مع عيادة د. أيمن السودانى بالتليفون أو واتساب أو الإيميل، واعرف العنوان ومواعيد العيادة.',
    'Contact the clinic of Dr. Ayman El-Sudany by phone or WhatsApp, and find the address and clinic hours.',
    ['رقم د. أيمن السودانى', 'عنوان عيادة د. أيمن السودانى', 'حجز دكتور مخ وأعصاب'],
    ['Dr. Ayman El-Sudany contact', 'Dr. Ayman El-Sudany clinic address']
  ),
  book: e(
    'احجز ميعاد كشف',
    'Book a Visit',
    'احجز ميعادك مع د. أيمن السودانى فى دقيقة. ابعت الطلب والعيادة هتتواصل معاك لتأكيد الميعاد، أو كلمنا على واتساب.',
    'Book your visit with Dr. Ayman El-Sudany in a minute. Send the request and the clinic will contact you to confirm, or message us on WhatsApp.',
    ['حجز دكتور مخ وأعصاب', 'حجز كشف قسطرة مخية', 'حجز د. أيمن السودانى'],
    ['book a neurologist', 'book brain catheterization consultation']
  ),
  'before-your-visit': e(
    'قبل زيارتك وقبل القسطرة المخية',
    'Before Your Visit',
    'تجيب معاك إيه، تجهز إزاى للقسطرة المخية، الصيام والأدوية، إيه اللى بيحصل يوم الإجراء، وعلامات لازم تبلغ عنها بعده.',
    'What to bring, how to prepare for catheterization, fasting and medicines, what happens on the day, and signs to report afterwards.',
    ['التجهيز لقسطرة المخ', 'الصيام قبل القسطرة المخية', 'بعد قسطرة المخ', 'تعليمات قبل القسطرة المخية'],
    ['how to prepare for brain angiography', 'fasting before angiography', 'after cerebral angiography']
  ),
  articles: e(
    'مقالات عن المخ والأعصاب',
    'Articles on Brain Health',
    'مقالات بسيطة من د. أيمن السودانى عن الجلطات، تمدد الشرايين، ضيق شريان الرقبة، وقسطرة المخ، علشان تفهم حالتك وتسأل الأسئلة الصح.',
    'Plain-language articles by Dr. Ayman El-Sudany on stroke, aneurysms, carotid narrowing and brain catheterization, to help you understand your case.',
    ['مقالات مخ وأعصاب', 'معلومات عن جلطة المخ', 'معلومات عن قسطرة المخ'],
    ['brain health articles', 'stroke information', 'brain aneurysm information']
  ),
  privacy: e(
    'سياسة الخصوصية',
    'Privacy Policy',
    'إزاى موقع د. أيمن السودانى بيجمع ويستخدم ويحمى بيانات الحجز والتحويل والزيارة، وحقوقك فى طلب تعديلها أو مسحها.',
    'How Dr. Ayman El-Sudany’s website collects, uses and protects booking, referral and visit data, and your right to correct or delete it.',
    ['سياسة الخصوصية'],
    ['privacy policy']
  ),
  terms: e(
    'شروط الاستخدام',
    'Terms of Use',
    'شروط استخدام موقع د. أيمن السودانى: المحتوى للتوعية ومش بديل عن الكشف، طلبات الحجز، الطوارئ، وتحويل الحالات من الأطباء.',
    'Terms of use for Dr. Ayman El-Sudany’s website: content is for awareness, not a substitute for an examination; booking requests, emergencies and referrals.',
    ['شروط الاستخدام'],
    ['terms of use']
  ),
};

export const seoProcedures = {
  'diagnostic-cerebral-angiography': e(
    'القسطرة المخية التشخيصية',
    'Diagnostic Cerebral Angiography',
    'القسطرة المخية التشخيصية: إمتى بنحتاجها، بتتعمل إزاى، التجهيز قبلها والمتابعة بعدها، بشرح بسيط من د. أيمن السودانى.',
    'Diagnostic cerebral angiography: when it is needed, how it is done, preparation and follow-up, explained simply by Dr. Ayman El-Sudany.',
    ['قسطرة المخ التشخيصية', 'قسطرة مخية تشخيصية', 'أشعة بالصبغة على المخ', 'DSA للمخ'],
    ['diagnostic cerebral angiography', 'brain angiogram', 'DSA brain']
  ),
  'carotid-stenting': e(
    'دعامة الشريان السباتى',
    'Carotid Artery Stenting',
    'دعامة الشريان السباتى لعلاج ضيق شريان الرقبة بالقسطرة المخية: إمتى بتتعمل، بتتعمل إزاى، والمتابعة بعدها.',
    'Carotid artery stenting for neck artery narrowing: when it is considered, how it is done, and the follow-up afterwards.',
    ['دعامة الشريان السباتى', 'ضيق شريان الرقبة', 'علاج ضيق الشريان السباتى بالقسطرة المخية'],
    ['carotid artery stenting', 'carotid stenosis treatment', 'carotid stent']
  ),
  'brain-aneurysm': e(
    'علاج تمدد شرايين المخ بالقسطرة المخية',
    'Brain Aneurysm Treatment',
    'تمدد شرايين المخ: إمتى المتابعة كفاية وإمتى نعالج، وإزاى بيتقفل التمدد بالقسطرة المخية من غير جراحة مفتوحة.',
    'Brain aneurysm: when follow-up is enough and when to treat, and how an aneurysm is closed by catheter without open surgery.',
    ['تمدد شرايين المخ', 'علاج تمدد الشريان بالمخ بالقسطرة المخية', 'أنيورزم المخ', 'تمدد شريانى فى المخ'],
    ['brain aneurysm treatment', 'aneurysm coiling', 'endovascular aneurysm treatment']
  ),
  avm: e(
    'التشوه الشريانى الوريدى بالمخ',
    'Brain AVM Treatment',
    'التشوه الشريانى الوريدى (AVM) فى المخ: يعنى إيه، أعراضه، وإزاى القسطرة المخية بتساعد فى علاجه ضمن خطة كاملة.',
    'Brain arteriovenous malformation (AVM): what it is, its symptoms, and how catheter embolization fits into a complete treatment plan.',
    ['التشوه الشريانى الوريدى', 'AVM فى المخ', 'علاج التشوه الشريانى بالقسطرة المخية'],
    ['brain AVM', 'arteriovenous malformation treatment', 'AVM embolization']
  ),
  'acute-stroke': e(
    'علاج جلطة المخ الحادة بالقسطرة المخية',
    'Acute Stroke Thrombectomy',
    'جلطة المخ الحادة: ليه كل دقيقة فارقة، وإزاى سحب الجلطة بالقسطرة المخية ممكن يكون جزء من العلاج فى الساعات الأولى.',
    'Acute ischemic stroke: why every minute matters, and how catheter clot removal may be part of treatment in the first hours.',
    ['علاج جلطة المخ بالقسطرة المخية', 'سحب الجلطة بالقسطرة المخية', 'جلطة المخ الحادة', 'قسطرة مخية لجلطة المخ'],
    ['stroke thrombectomy', 'mechanical thrombectomy', 'acute ischemic stroke treatment']
  ),
  'chronic-subdural-hematoma': e(
    'علاج النزيف المزمن تحت الأم الجافية بالقسطرة المخية',
    'Middle Meningeal Artery Embolization to Treat Chronic Subdural Hematoma',
    'النزيف المزمن تحت الأم الجافية: الأعراض، وإزاى قسطرة مخية لغلق الشريان السحائى الأوسط (MMA) بتقلل فرصة رجوعه.',
    'Chronic subdural hematoma: the symptoms, and how middle meningeal artery (MMA) embolization helps lower the chance of it returning.',
    ['النزيف تحت الأم الجافية', 'نزيف مزمن على المخ', 'قسطرة مخية للشريان السحائى الأوسط'],
    ['chronic subdural hematoma', 'MMA embolization', 'middle meningeal artery embolization']
  ),
  'intracranial-stenting': e(
    'دعامة شرايين المخ',
    'Intracranial Artery Stenting',
    'دعامة شرايين المخ لعلاج ضيق الشرايين داخل المخ: إمتى بنفكر فيها وإزاى بيتقرر الأنسب لكل حالة.',
    'Intracranial artery stenting for narrowing inside the brain: when it is considered and how the right option is chosen for each case.',
    ['دعامة شرايين المخ', 'ضيق شرايين المخ', 'تركيب دعامة فى المخ'],
    ['intracranial stenting', 'intracranial stenosis', 'brain artery stent']
  ),
  'vertebral-artery-stenting': e(
    'دعامة الشريان الفقرى',
    'Vertebral Artery Stenting',
    'دعامة الشريان الفقرى لعلاج ضيق الشريان المغذى لمؤخرة المخ: الأعراض، التشخيص، وإمتى تكون القسطرة المخية مناسبة.',
    'Vertebral artery stenting for narrowing of the artery supplying the back of the brain: symptoms, diagnosis, and when a catheter approach fits.',
    ['دعامة الشريان الفقرى', 'ضيق الشريان الفقرى', 'دوخة بسبب الشريان الفقرى'],
    ['vertebral artery stenting', 'vertebral artery stenosis']
  ),
  'dural-av-fistula': e(
    'الناسور الشريانى الوريدى الجافى',
    'Dural Arteriovenous Fistula',
    'الناسور الشريانى الوريدى الجافى: أعراضه زى الطنين النابض، وإزاى بيتقفل بالقسطرة المخية.',
    'Dural arteriovenous fistula: symptoms such as pulsatile tinnitus, and how it is closed by catheter.',
    ['الناسور الشريانى الوريدى الجافى', 'طنين نابض فى الودن', 'ناسور شريانى فى المخ'],
    ['dural arteriovenous fistula', 'dural AVF', 'pulsatile tinnitus']
  ),
  'carotid-cavernous-fistula': e(
    'ناسور الشريان السباتى الكهفى',
    'Carotid-Cavernous Fistula',
    'ناسور الشريان السباتى الكهفى: احمرار وبروز العين وطنين، وإزاى القسطرة المخية بتقفل الناسور.',
    'Carotid-cavernous fistula: eye redness, bulging and a whooshing sound, and how a catheter procedure closes the fistula.',
    ['ناسور الشريان السباتى الكهفى', 'بروز العين واحمرارها', 'CCF'],
    ['carotid-cavernous fistula', 'CCF treatment']
  ),
  'tumor-embolization': e(
    'قسطرة مخية لغلق الشرايين المغذية للأورام',
    'Pre-operative Tumor Embolization',
    'قسطرة مخية لغلق الشرايين المغذية للأورام قبل الجراحة: إمتى بيطلبها جراح المخ وإزاى بتساعد فى العملية.',
    'Pre-operative tumor embolization: when a neurosurgeon requests it and how it supports the operation.',
    ['قسطرة مخية للأورام قبل الجراحة', 'غلق الشرايين المغذية للورم', 'قسطرة مخية لورم المخ'],
    ['tumor embolization', 'pre-operative embolization', 'meningioma embolization']
  ),
  'venous-sinus-stenting': e(
    'دعامة الجيوب الوريدية للمخ',
    'Venous Sinus Stenting',
    'دعامة الجيوب الوريدية للمخ لحالات ارتفاع ضغط المخ مجهول السبب المرتبط بضيق الجيوب الوريدية.',
    'Venous sinus stenting for idiopathic intracranial hypertension linked to venous sinus narrowing.',
    ['دعامة الجيوب الوريدية', 'ارتفاع ضغط المخ', 'ضيق الجيوب الوريدية'],
    ['venous sinus stenting', 'idiopathic intracranial hypertension', 'IIH treatment']
  ),
  'spinal-angiography': e(
    'القسطرة التشخيصية والعلاجية على النخاع الشوكى',
    'Spinal Angiography',
    'القسطرة التشخيصية والعلاجية على النخاع الشوكى: إمتى بنحتاجها لتشخيص وعلاج تشوهات أو ناسور فى شرايين النخاع الشوكى.',
    'Spinal angiography: when it is needed to diagnose and treat malformations or fistulas in the spinal cord arteries.',
    ['قسطرة النخاع الشوكى', 'علاج تشوهات النخاع الشوكى', 'ناسور النخاع الشوكى'],
    ['spinal angiography', 'spinal AVM', 'spinal dural fistula']
  ),
  'vasospasm-treatment': e(
    'علاج تقلص شرايين المخ بعد النزيف تحت الأم العنكبوتية',
    'Cerebral Vasospasm Treatment after Subarachnoid Haemorrhage',
    'تقلص شرايين المخ بعد نزيف تمدد الشريان: ليه بيحصل، علاماته، وإزاى القسطرة المخية بتساعد فى علاجه.',
    'Cerebral vasospasm after aneurysm bleeding: why it happens, its signs, and how catheter treatment helps.',
    ['تقلص شرايين المخ', 'تقلص الشرايين بعد نزيف المخ', 'علاج التقلص بالقسطرة المخية'],
    ['cerebral vasospasm', 'vasospasm treatment', 'subarachnoid haemorrhage vasospasm']
  ),
};

export const seoArticles = {
  'what-is-brain-angiography': e(
    'قسطرة المخ التشخيصية: إيه اللى بيحصل بالظبط؟',
    'Diagnostic Brain Angiography: What Happens?',
    'خطوة بخطوة: إيه اللى بيحصل فى قسطرة المخ التشخيصية من التجهيز لحد الخروج، وإجابات أكتر الأسئلة اللى بتقلق المرضى.',
    'Step by step through a diagnostic brain angiogram, from preparation to going home, with answers to the questions patients worry about most.',
    ['قسطرة المخ التشخيصية', 'خطوات قسطرة المخ', 'هل قسطرة المخ مؤلمة'],
    ['what is brain angiography', 'cerebral angiogram procedure']
  ),
  'incidental-brain-aneurysm': e(
    'تمدد شريانى ظهر بالصدفة فى الأشعة',
    'An Aneurysm Found by Chance',
    'ظهر تمدد شريانى فى المخ بالصدفة فى أشعة؟ إمتى المتابعة كفاية، إمتى نفكر فى العلاج، والأسئلة اللى تسألها لدكتورك.',
    'An aneurysm showed up by chance on a scan? When follow-up is enough, when to consider treatment, and what to ask your doctor.',
    ['تمدد شريانى بالصدفة', 'تمدد شرايين المخ', 'متابعة تمدد الشريان'],
    ['incidental brain aneurysm', 'unruptured aneurysm']
  ),
  'stroke-signs-every-family-should-know': e(
    'علامات جلطة المخ اللى لازم كل البيت يعرفها',
    'Stroke Signs Every Family Should Know',
    'ميل الوش، ضعف الدراع، لخبطة الكلام: علامات جلطة المخ اللى لازم كل البيت يعرفها، وتعمل إيه فى أول دقايق.',
    'Face drooping, arm weakness, slurred speech: the stroke signs every family should know, and what to do in the first minutes.',
    ['علامات جلطة المخ', 'أعراض الجلطة الدماغية', 'أعراض جلطة المخ المبكرة'],
    ['stroke signs', 'FAST stroke symptoms', 'early stroke symptoms']
  ),
  'carotid-stenosis-when-to-act': e(
    'ضيق شريان الرقبة: إمتى نتدخل؟',
    'Carotid Narrowing: When to Act?',
    'ضيق شريان الرقبة (الشريان السباتى): إمتى المتابعة والأدوية كفاية، وإمتى بنفكر فى الدعامة أو الجراحة.',
    'Carotid artery narrowing: when follow-up and medicines are enough, and when stenting or surgery is considered.',
    ['ضيق شريان الرقبة', 'ضيق الشريان السباتى', 'علاج ضيق شريان الرقبة'],
    ['carotid stenosis', 'carotid narrowing treatment']
  ),
};
