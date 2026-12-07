// Privacy policy and terms of use (Arabic first, English second).
// DRAFT: written from what the site actually collects (booking form, doctor-referral form, click and visit analytics,
// Meta Pixel / Conversions API, Google Analytics). Have a lawyer review before launch, and update `updated` on every change.
// Each section is { h: {ar,en}, p: [{ar,en}, ...] } or { h, list: [{ar,en}, ...] }. {phone} is filled from Settings.

export const legalUpdated = '2026-12-07';

export const privacy = {
  title: { ar: 'سياسة الخصوصية', en: 'Privacy policy' },
  intro: {
    ar: 'بياناتك أمانة. الصفحة دى بتشرح بوضوح إيه البيانات اللى بنجمعها من الموقع، بنستخدمها فى إيه، مين ممكن يشوفها، وإزاى تطلب تعديلها أو مسحها.',
    en: 'Your data is held in trust. This page explains plainly what the website collects, what it is used for, who can see it, and how to ask for it to be corrected or deleted.',
  },
  sections: [
    {
      h: { ar: 'مين المسؤول عن بياناتك', en: 'Who is responsible for your data' },
      p: [
        {
          ar: 'الموقع ده تابع لعيادة د. أيمن السودانى للمخ والأعصاب والقسطرة المخية، والعيادة هى المسؤولة عن البيانات اللى بتبعتها من خلاله. للتواصل بخصوص الخصوصية: واتساب {phone}.',
          en: 'This website belongs to the clinic of Dr. Ayman El-Sudany (neurology and brain catheterization), which is responsible for the data you send through it. For privacy questions: WhatsApp {phone}.',
        },
      ],
    },
    {
      h: { ar: 'البيانات اللى بنجمعها', en: 'What we collect' },
      list: [
        {
          ar: 'نموذج الحجز: الاسم، رقم الموبايل، صلة القرابة بالمريض، سبب الزيارة، اليوم المفضل، الملاحظات اللى بتكتبها، وهل معاك أشعة أو تقارير.',
          en: 'Booking form: name, mobile number, relationship to the patient, reason for the visit, preferred day, any notes you write, and whether you have scans or reports.',
        },
        {
          ar: 'نموذج تحويل الأطباء: اسم الطبيب وتخصصه ومدينته، اسم المريض ورقمه، ملخص الحالة، ومدى الاستعجال.',
          en: 'Doctor referral form: the referring doctor’s name, specialty and city, the patient’s name and number, a case summary and the urgency.',
        },
        {
          ar: 'نموذج الحجز ونموذج التحويل مش بيتسجلوا على الموقع: لما تدوس «ابعت على واتساب» بيفتح واتساب برسالة فيها البيانات اللى كتبتها، وبتوصل للعيادة بس لما تبعتها أنت.',
          en: 'The booking and referral forms are not saved on the website: when you tap “Send on WhatsApp”, WhatsApp opens with a message containing what you typed, and it reaches the clinic only when you send it.',
        },
        {
          ar: 'بيانات الزيارة: الصفحة اللى دخلت منها، الموقع أو الحملة اللى وصلتك لينا (زى روابط الإعلانات اللى فيها utm)، والضغط على أزرار واتساب أو الاتصال أو الخريطة. البيانات دى مش بتتربط باسمك.',
          en: 'Visit data: the first page you opened, the site or campaign that sent you (such as ad links with utm tags), and taps on the WhatsApp, call or map buttons. This is not linked to your name.',
        },
        {
          ar: 'لما تكلمنا على واتساب أو بالتليفون، المحادثة بتكون مع العيادة مباشرة وبتخضع لسياسة واتساب أو شركة الاتصالات كمان.',
          en: 'When you message us on WhatsApp or call, the conversation is with the clinic directly and is also covered by WhatsApp’s or your phone carrier’s own policy.',
        },
      ],
    },
    {
      h: { ar: 'بنستخدمها فى إيه', en: 'How we use it' },
      list: [
        { ar: 'نتواصل معاك لتأكيد الميعاد وتجهيز الزيارة.', en: 'To contact you, confirm the appointment and prepare the visit.' },
        { ar: 'نرد على الطبيب اللى حوّل الحالة ونبعتله ملخص مكتوب لما يكون ده فى مصلحة المريض.', en: 'To reply to the referring doctor and send a written summary when it serves the patient.' },
        { ar: 'نعرف أنهى صفحات ومصادر بتفيد الناس أكتر، علشان نحسن الموقع والمحتوى.', en: 'To learn which pages and sources help people most, so we can improve the site and its content.' },
        {
          ar: 'نقيس نتيجة إعلاناتنا بشكل عام (عدد طلبات الحجز أو التواصل)، من غير ما نبعت اسمك أو رقمك أو أى تفاصيل طبية لأى منصة إعلانية.',
          en: 'To measure our ads in aggregate (how many booking or contact requests they bring), without sending your name, number or any medical detail to any ad platform.',
        },
      ],
    },
    {
      h: { ar: 'أدوات القياس وملفات تعريف الارتباط (Cookies)', en: 'Measurement tools and cookies' },
      p: [
        {
          ar: 'الموقع ممكن يستخدم Google Analytics و Meta Pixel مع Meta Conversions API. الأدوات دى بتحفظ ملفات صغيرة (cookies) فى المتصفح وبتعرف إن فيه زيارة أو طلب حجز حصل، ومعاها بيانات تقنية زى عنوان الـ IP ونوع المتصفح. اللى بيتبعت لهم هو نوع الحدث (زيارة صفحة، ضغطة واتساب أو اتصال، طلب حجز أو تحويل) والصفحة بس.',
          en: 'The website may use Google Analytics and the Meta Pixel with the Meta Conversions API. These tools store small files (cookies) in your browser and record that a visit or booking request happened, with technical data such as IP address and browser type. What they receive is the kind of event (page view, WhatsApp or call tap, booking or referral request) and the page only.',
        },
        {
          ar: 'تقدر تمنع أو تمسح الـ cookies من إعدادات المتصفح، وتتحكم فى الإعلانات اللى بتظهرلك من إعدادات الإعلانات فى حسابك على فيسبوك وإنستجرام وجوجل. الموقع هيفضل شغال عادى.',
          en: 'You can block or delete cookies in your browser settings, and control the ads you see in the ad settings of your Facebook, Instagram and Google accounts. The website keeps working normally.',
        },
      ],
    },
    {
      h: { ar: 'مين ممكن يشوف بياناتك', en: 'Who can see your data' },
      list: [
        { ar: 'فريق العيادة المسؤول عن الحجز والمتابعة، وكل واحد بيشوف اللى محتاجه لشغله بس.', en: 'The clinic team handling bookings and follow-up, each seeing only what their work needs.' },
        {
          ar: 'شركات بتقدم لنا خدمات تقنية: استضافة الموقع وقاعدة البيانات، البريد الإلكترونى، واتساب للأعمال، وأدوات القياس اللى فوق. بيتعاملوا مع البيانات بالقدر اللازم لتقديم الخدمة.',
          en: 'Companies that provide technical services to us: website and database hosting, email, WhatsApp Business, and the measurement tools above, handling data only as needed to provide the service.',
        },
        { ar: 'جهة رسمية لو القانون طلب ده.', en: 'An authority, where the law requires it.' },
      ],
      p: [{ ar: 'إحنا مش بنبيع بياناتك ولا بنأجرها لأى حد.', en: 'We never sell or rent your data to anyone.' }],
    },
    {
      h: { ar: 'مدة الاحتفاظ بالبيانات', en: 'How long we keep it' },
      p: [
        {
          ar: 'بنحتفظ ببيانات الحجز والتحويل طول ما هى لازمة لرعاية المريض ومتابعته، وللمدة اللى بيطلبها القانون للسجلات الطبية. بيانات الزيارة المجمعة بنحتفظ بيها لحد سنتين. بعد كده بتتمسح أو بتتحول لأرقام عامة مش بتدل على حد.',
          en: 'Booking and referral data are kept as long as needed for the patient’s care and follow-up, and for the period the law sets for medical records. Aggregated visit data are kept for up to two years. After that they are deleted or reduced to general figures that identify no one.',
        },
      ],
    },
    {
      h: { ar: 'حقوقك', en: 'Your rights' },
      p: [
        {
          ar: 'من حقك تعرف إيه البيانات اللى عندنا عنك، تطلب نسخة منها، تصححها، أو تطلب مسحها لو مفيش التزام قانونى أو طبى بالاحتفاظ بيها، وتسحب موافقتك على التواصل فى أى وقت، وده وفقًا لقانون حماية البيانات الشخصية رقم 151 لسنة 2020. ابعت طلبك على واتساب {phone}، وهنرد عليك فى أقرب وقت.',
          en: 'You may ask what data we hold about you, request a copy, correct it, ask for it to be deleted where no legal or medical duty requires us to keep it, and withdraw your consent to be contacted at any time, in line with Egypt’s Personal Data Protection Law No. 151 of 2020. Send your request on WhatsApp {phone} and we will reply as soon as we can.',
        },
      ],
    },
    {
      h: { ar: 'حماية البيانات', en: 'How we protect it' },
      p: [
        {
          ar: 'الموقع شغال بتشفير HTTPS، ولوحة تحكم العيادة محمية بكلمة سر ومش متاحة للعامة، والنماذج عليها حماية من الإرسال المتكرر. مفيش نظام آمن 100%، فبنطلب منك ما تكتبش فى النماذج تفاصيل طبية أكتر من اللازم لترتيب الميعاد.',
          en: 'The site runs over HTTPS, the clinic dashboard is password-protected and not public, and the forms are protected against repeated sending. No system is 100% secure, so please do not write more medical detail in the forms than is needed to arrange the visit.',
        },
      ],
    },
    {
      h: { ar: 'الأطفال', en: 'Children' },
      p: [
        {
          ar: 'لو المريض أقل من 18 سنة، المفروض اللى يملأ النموذج يكون ولى الأمر أو حد من الأسرة بموافقته.',
          en: 'If the patient is under 18, the form should be filled in by a parent or guardian, or a family member with their consent.',
        },
      ],
    },
    {
      h: { ar: 'التعديلات على السياسة', en: 'Changes to this policy' },
      p: [
        {
          ar: 'ممكن نحدّث السياسة دى لما الموقع أو القوانين تتغير. تاريخ آخر تحديث مكتوب تحت، والنسخة المنشورة هنا هى المعمول بيها.',
          en: 'We may update this policy when the website or the law changes. The date of the last update is shown below, and the version published here is the one in force.',
        },
      ],
    },
  ],
};

export const terms = {
  title: { ar: 'شروط الاستخدام', en: 'Terms of use' },
  intro: {
    ar: 'استخدامك للموقع معناه إنك موافق على الشروط دى. كتبناها ببساطة علشان تبقى عارف الموقع بيقدم إيه وما بيقدمش إيه.',
    en: 'Using this website means you accept these terms. We wrote them simply so you know what the site does and does not offer.',
  },
  sections: [
    {
      h: { ar: 'المحتوى للتوعية', en: 'Content is for awareness' },
      p: [
        {
          ar: 'كل المعلومات الطبية على الموقع، من صفحات الإجراءات والمقالات والأسئلة الشائعة، للتوعية العامة. مش بديل عن الكشف، ومش تشخيص لحالتك. قرار العلاج المناسب بيتاخد بعد الكشف ومراجعة الأشعة والتقارير.',
          en: 'All medical information on this site, in the procedure pages, articles and FAQ, is general awareness. It is not a substitute for an examination and not a diagnosis of your case. The right treatment is decided after an examination and a review of your scans and reports.',
        },
        {
          ar: 'الموقع مش بيوعد بنتيجة معينة لأى إجراء. كل حالة ليها ظروفها، والدكتور بيشرحلك الفايدة والمخاطر المتوقعة لحالتك قبل أى قرار.',
          en: 'The website does not promise any particular result from any procedure. Every case is different, and the doctor explains the expected benefit and risks for your case before any decision.',
        },
      ],
    },
    {
      h: { ar: 'الطوارئ', en: 'Emergencies' },
      p: [
        {
          ar: 'الموقع والنماذج وواتساب مش وسيلة للطوارئ. لو فيه أعراض جلطة دلوقتى (ميل فى الوش، ضعف فى دراع أو رجل، لخبطة فى الكلام) أو صداع مفاجئ شديد، اطلب الإسعاف 123 أو روح أقرب طوارئ فورًا.',
          en: 'The website, its forms and WhatsApp are not for emergencies. If stroke symptoms are happening now (face drooping, weakness in an arm or leg, slurred speech) or a sudden severe headache, call an ambulance (123 in Egypt) or go to the nearest emergency room immediately.',
        },
      ],
    },
    {
      h: { ar: 'طلبات الحجز', en: 'Booking requests' },
      p: [
        {
          ar: 'نموذج الحجز بيجهز رسالة واتساب للعيادة، والميعاد بيتأكد بعد ما العيادة تتواصل معاك بالتليفون أو واتساب. الرسوم بتتوضح من العيادة مباشرة حسب نوع الكشف أو الإجراء، والموقع مش بيعرض أسعار.',
          en: 'The booking form prepares a WhatsApp message to the clinic; the appointment is confirmed once the clinic contacts you by phone or WhatsApp. Fees are explained by the clinic directly according to the type of visit or procedure; the website does not show prices.',
        },
        {
          ar: 'من فضلك اكتب بيانات صحيحة ورقم تقدر ترد عليه، ولو حجزت لحد تانى يكون عارف وموافق.',
          en: 'Please give accurate details and a number you can answer, and if you book for someone else, make sure they know and agree.',
        },
      ],
    },
    {
      h: { ar: 'تحويل الحالات من الأطباء', en: 'Referrals from doctors' },
      p: [
        {
          ar: 'الطبيب اللى بيحوّل حالة من خلال الموقع مسؤول إنه ياخد موافقة المريض على مشاركة بياناته مع العيادة، ويبعت بس اللى محتاجينه لتقييم الحالة.',
          en: 'A doctor referring a patient through the website is responsible for obtaining the patient’s consent to share their details with the clinic, and for sending only what is needed to assess the case.',
        },
      ],
    },
    {
      h: { ar: 'استخدام مقبول', en: 'Acceptable use' },
      p: [
        {
          ar: 'ممنوع استخدام الموقع لإرسال بيانات حد من غير إذنه، أو رسائل مزعجة أو مضللة، أو محاولة الوصول للوحة التحكم أو تعطيل الموقع.',
          en: 'Do not use the website to send someone’s details without their permission, to send spam or misleading messages, or to try to reach the dashboard or disrupt the site.',
        },
      ],
    },
    {
      h: { ar: 'حقوق الملكية', en: 'Ownership' },
      p: [
        {
          ar: 'النصوص والصور والشعار والتصميم ملك العيادة أو مستخدمة بتصريح. تقدر تشارك رابط أى صفحة بحرية، لكن نسخ المحتوى أو استخدامه تجاريًا محتاج إذن مكتوب.',
          en: 'The text, images, logo and design belong to the clinic or are used with permission. You are welcome to share a link to any page; copying the content or using it commercially needs written permission.',
        },
      ],
    },
    {
      h: { ar: 'روابط خارجية', en: 'Outside links' },
      p: [
        {
          ar: 'الموقع فيه روابط لمواقع تانية زى الأخبار وخرائط جوجل وواتساب ومنصات التواصل. المواقع دى ليها سياساتها، وإحنا مش مسؤولين عن محتواها.',
          en: 'The site links to other websites such as news sites, Google Maps, WhatsApp and social platforms. Those sites have their own policies, and we are not responsible for their content.',
        },
      ],
    },
    {
      h: { ar: 'حدود المسؤولية', en: 'Limits of responsibility' },
      p: [
        {
          ar: 'بنبذل كل جهد علشان المعلومات تكون دقيقة ومحدّثة، لكن الموقع بيتقدم كما هو. العيادة مش مسؤولة عن أى قرار بيتاخد بالاعتماد على محتوى الموقع لوحده من غير كشف.',
          en: 'We make every effort to keep the information accurate and up to date, but the website is provided as is. The clinic is not responsible for any decision taken on the website’s content alone, without an examination.',
        },
      ],
    },
    {
      h: { ar: 'القانون والتعديلات', en: 'Law and changes' },
      p: [
        {
          ar: 'الشروط دى بتخضع للقانون المصرى. ممكن نحدّثها من وقت للتانى، والنسخة المنشورة هنا هى المعمول بيها. لأى سؤال: واتساب {phone}.',
          en: 'These terms are governed by Egyptian law. We may update them from time to time, and the version published here is the one in force. Questions: WhatsApp {phone}.',
        },
      ],
    },
  ],
};
