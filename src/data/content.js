// Site-wide content blocks (bilingual). Medical statements are drafts pending the doctor's approval.

// Articles on the first brain catheterization in Sharqia (October 2026).
export const press = [
  { ar: 'الأهرام', en: 'Al-Ahram', url: 'https://gate.ahram.org.eg/News/5943018.aspx' },
  { ar: 'الوطن', en: 'El Watan', url: 'https://www.elwatannews.com/news/details/8375085' },
  { ar: 'الدستور', en: 'El Dostour', url: 'https://www.dostor.org/5735660' },
  { ar: 'صدى البلد', en: 'Sada El Balad', url: 'https://www.elbalad.news/7137650' },
];

// Years of experience (doctor's edits, Dec 2026).
export const experience = { neurology: 18, cath: 14 };

export const journey = [
  {
    n: '01',
    title: { ar: 'أول رسالة', en: 'First message' },
    body: { ar: 'رد خلال 15 دقيقة فى مواعيد العمل، بإجابة واضحة ومن غير لف ودوران.', en: 'A reply within 15 minutes during working hours, clear and straightforward.' },
  },
  {
    n: '02',
    title: { ar: 'قبل الميعاد', en: 'Before your visit' },
    body: { ar: 'ميعاد بوقت دخول محدد بدل أسبقية الحضور، وتذكير قبلها بيوم.', en: 'A fixed entry time instead of first-come-first-served, with a reminder the day before.' },
  },
  {
    n: '03',
    title: { ar: 'فى الكشف', en: 'At the consultation' },
    body: { ar: 'بنسمع الحكاية كاملة ونراجع الأشعة، وحضرتك بتخرج بملخص مكتوب: الحالة، هل محتاجة قسطرة مخية، والخطوات.', en: 'We hear the full story and review the imaging. You leave with a written summary: the condition, whether a catheter is needed, and the next steps.' },
  },
  {
    n: '04',
    title: { ar: 'بعد 3 أيام', en: 'Three days later' },
    body: { ar: 'مكالمة متابعة للحالات اللى محتاجة قرار، نرد فيها على أسئلة العيلة.', en: 'A follow-up call for cases facing a decision, to answer the family’s questions.' },
  },
];

export const personas = [
  {
    key: 'family',
    tab: { ar: 'ابن أو بنت المريض', en: 'The son or daughter' },
    fear: { ar: 'إن القسطرة المخية خطيرة على سن كبير', en: 'That a catheter procedure is dangerous at an older age' },
    message: { ar: 'هنشرحلك الحالة بوضوح قبل أى قرار، ونرد على كل أسئلة العيلة.', en: 'We will explain the condition clearly before any decision, and answer every family question.' },
    points: {
      ar: ['ملخص مكتوب تقدر توريه للعيلة', 'مكالمة متابعة بعد 3 أيام', 'شرح بلغة بسيطة من غير مصطلحات'],
      en: ['A written summary to share with the family', 'A follow-up call after three days', 'Plain language, no jargon'],
    },
  },
  {
    key: 'patient',
    tab: { ar: 'المريض نفسه', en: 'The patient' },
    fear: { ar: 'التكلفة ومضاعفات الإجراء', en: 'The cost and possible complications' },
    message: { ar: 'رأى واضح: محتاج قسطرة مخية ولا لأ، وليه.', en: 'A clear opinion: whether you need a catheter procedure or not, and why.' },
    points: {
      ar: ['رأى تانى بصراحة', 'التكلفة بتتقال بالتفصيل فى العيادة', 'مش كل حالة محتاجة قسطرة مخية'],
      en: ['An honest second opinion', 'Costs explained in detail at the clinic', 'Not every case needs a catheter'],
    },
  },
  {
    key: 'doctor',
    tab: { ar: 'الدكتور اللى بيحوّل', en: 'The referring doctor' },
    fear: { ar: 'إن المريض ما يرجعش ليه', en: 'That the patient will not come back' },
    message: { ar: 'المريض بيرجعلك بتقرير كامل.', en: 'Your patient returns to you with a full report.' },
    points: {
      ar: ['تحويل بخطوة واحدة', 'تقرير مكتوب بعد الكشف أو الإجراء', 'المتابعة الأساسية بتفضل معاك'],
      en: ['One-step referral', 'A written report after the visit or procedure', 'Primary follow-up stays with you'],
    },
  },
];

export const costFactors = [
  { title: { ar: 'نوع الإجراء', en: 'The procedure type' }, body: { ar: 'تشخيصى ولا علاجى، ومدى تعقيد الحالة.', en: 'Diagnostic or therapeutic, and how complex the case is.' } },
  { title: { ar: 'الأدوات المستخدمة', en: 'Devices used' }, body: { ar: 'الدعامات والملفات والفلاتر بتختلف حسب كل حالة.', en: 'Stents, coils and filters vary from case to case.' } },
  { title: { ar: 'المستشفى والإقامة', en: 'Hospital and stay' }, body: { ar: 'مكان الإجراء ومدة الإقامة والرعاية بعده.', en: 'Where it is performed, length of stay and aftercare.' } },
  { title: { ar: 'السعر بيشمل إيه', en: 'What it includes' }, body: { ar: 'بنكتبلك بالتفصيل إيه اللى داخل فى التكلفة قبل أى قرار.', en: 'We write down exactly what is included before any decision.' } },
];

export const about = {
  intro: {
    ar: 'د. أيمن حسن السودانى، استشارى أمراض المخ والأعصاب والقسطرة المخية، وأستاذ مساعد بكلية الطب، جامعة عين شمس. خبرة 18 سنة فى المخ والأعصاب، و14 سنة فى القسطرة المخية.',
    en: 'Dr. Ayman Hassan El-Sudany is a consultant in neurology and brain catheterization and an Assistant Professor at the Faculty of Medicine, Ain Shams University, with 18 years in neurology and 14 years in brain catheterization.',
  },
  philosophy: {
    ar: 'أكتر كلمة المرضى بيوصفوه بيها: «مستمع جيد». وده أساس طريقته: يسمع الحكاية كاملة، يشرح للمريض وأهله بلغة بسيطة، ويقول بصراحة لو الحالة مش محتاجة قسطرة مخية.',
    en: 'The words patients use for him most often: “a good listener”. That is the core of his approach: hear the whole story, explain simply to the patient and family, and say honestly when a case does not need a catheter.',
  },
  // Longer About page. DRAFT copy for the doctor to approve.
  sections: [
    {
      title: { ar: 'نبذة عن الدكتور', en: 'About Dr. Ayman' },
      body: {
        ar: 'د. أيمن حسن السودانى حاصل على الدكتوراة فى طب المخ والأعصاب، وأستاذ مساعد بكلية الطب، جامعة عين شمس. بقاله 18 سنة بيعالج أمراض المخ والأعصاب، ومنهم 14 سنة فى القسطرة المخية لعلاج جلطات ونزيف المخ.\nبيجمع بين الاتنين: التشخيص والعلاج الدوائى والمتابعة كاستشارى مخ وأعصاب، والعلاج بالقسطرة المخية لما الحالة تحتاجها. وده معناه إن المريض بيفضل مع نفس الدكتور من أول كشف، للأشعة، للقسطرة المخية لو محتاجها، لحد المتابعة بعدها.',
        en: 'Dr. Ayman Hassan El-Sudany holds a doctorate in neurology and is an Assistant Professor at the Faculty of Medicine, Ain Shams University. He has treated brain and nerve conditions for 18 years, 14 of them in brain catheterization for brain clots and brain bleeding.\nHe brings both together: diagnosis, medication and follow-up as a neurology consultant, and brain catheterization when a case needs it. So the patient stays with the same doctor from the first visit, through the scans and any brain catheterization, to the follow-up afterwards.',
      },
    },
    {
      title: { ar: 'ليه اختار قسطرة المخ', en: 'Why brain catheterization' },
      body: {
        ar: 'قسطرة المخ بتسمح بعلاج مشاكل خطيرة فى شرايين المخ من جوه الشريان نفسه، من غير فتح للجمجمة فى حالات كتير. د. أيمن اتخصص فيها عشان المرضى يلاقوا العلاج ده قريب منهم، من غير سفر طويل فى وقت كل دقيقة فيه فارقة.',
        en: 'Brain catheterization treats serious problems in the brain arteries from inside the artery, often without opening the skull. Dr. Ayman specialised in it so patients can find this care close to home, without a long journey when every minute counts.',
      },
    },
    {
      title: { ar: 'القرار الصح قبل الإجراء', en: 'The right decision before any procedure' },
      body: {
        ar: 'مش كل حالة محتاجة قسطرة مخية. قبل أى خطوة بيراجع الأشعة والتاريخ المرضى بالكامل، وبيقارن بين العلاج الدوائى والمتابعة والتدخل. ولو الحالة مش محتاجة قسطرة مخية، بيقول ده بوضوح.\nالهدف إن المريض وأهله يخرجوا من الكشف فاهمين الحالة والاختيارات، ومرتاحين للقرار.',
        en: 'Not every case needs a catheter. Before any step he reviews the scans and full history, and compares medication, follow-up and intervention. If a case does not need a catheter, he says so clearly.\nThe aim is that the patient and family leave the visit understanding the condition and the options, and comfortable with the decision.',
      },
    },
    {
      title: { ar: 'الأهل جزء من الشرح', en: 'The family is part of the conversation' },
      body: {
        ar: 'فى أمراض المخ، القرار غالبًا بيتاخد مع العيلة. علشان كده الشرح بيكون للمريض وأهله مع بعض، بلغة بسيطة ومن غير مصطلحات معقدة، مع وقت كافى للأسئلة.',
        en: 'With brain conditions, decisions are usually made with the family. So the explanation is for the patient and family together, in plain language without complex terms, with enough time for questions.',
      },
    },
    {
      title: { ar: 'متابعة بعد الإجراء', en: 'Follow-up after the procedure' },
      body: {
        ar: 'الإجراء مش نهاية الرحلة. بعده فى خطة متابعة واضحة: الأدوية، مواعيد الأشعة، وإمتى ترجع لحياتك الطبيعية، ورقم تتواصل عليه لو عندك سؤال.',
        en: 'The procedure is not the end of the journey. Afterwards there is a clear follow-up plan: medication, imaging dates, when to return to normal life, and a number to reach if you have a question.',
      },
    },
  ],
  steps: [
    { title: { ar: 'نسمع الحكاية', en: 'We listen' }, body: { ar: 'الأعراض من أولها، والأدوية، والتاريخ المرضى، وأسئلة الأهل.', en: 'The symptoms from the start, medication, history and the family’s questions.' } },
    { title: { ar: 'نراجع الأشعة', en: 'We review the scans' }, body: { ar: 'الرنين أو المقطعية أو أى قسطرة مخية سابقة، ولو محتاجين أشعة إضافية بنقول ليه.', en: 'MRI, CT or any previous angiography, and if more imaging is needed we explain why.' } },
    { title: { ar: 'نشرح الاختيارات', en: 'We explain the options' }, body: { ar: 'علاج دوائى، متابعة، أو تدخل بالقسطرة المخية، مع مميزات وعيوب كل اختيار.', en: 'Medication, follow-up or catheter treatment, with the pros and cons of each.' } },
    { title: { ar: 'نتابع معاك', en: 'We follow up' }, body: { ar: 'خطة مكتوبة ومواعيد متابعة، ونفضل معاك بعد الكشف أو الإجراء.', en: 'A written plan and follow-up dates, and we stay with you after the visit or procedure.' } },
  ],
  // Titles exactly as on the doctor's card (Dec 2026), with the Ain Shams title he asked for.
  credentials: [
    { ar: 'دكتوراة طب المخ والأعصاب', en: 'Doctorate (MD) in Neurology' },
    { ar: 'استشارى أمراض المخ والأعصاب والعمود الفقرى', en: 'Consultant in brain, nerve and spine disorders' },
    { ar: 'استشارى القسطرة المخية لعلاج جلطات ونزيف المخ', en: 'Consultant in brain catheterization for brain clots and bleeding' },
    { ar: 'أستاذ مساعد بكلية الطب، جامعة عين شمس', en: 'Assistant Professor, Faculty of Medicine, Ain Shams University' },
  ],
};

// The doctor's titles, in the order of his card. Shown under his name on the home page and in the footer.
export const doctorTitles = about.credentials;
