// The clinic's real contact details. The site uses these whenever the matching field in
// Dashboard > Settings (or a branch) is empty, so the call and WhatsApp buttons always work.
export const CLINIC = {
  phone: '+20 100 753 3973',
  whatsapp: '+20 100 753 3973',
  // Mobile on the doctor's card, for questions about brain catheterization.
  cath_phone: '01110805581',
  // Sharqia health directorate post on the first brain catheterization (Oct 2026). Empty = button hidden.
  directorate_url: '',
  website: 'https://draymanel-sudany.com',
  address_ar: 'مدينة العبور، الحى الأول، أمام سنتر العبور، أعلى ماركت الفرجانى، الدور الثانى',
  address_en: 'Obour City, First District, opposite Obour Center, above El Fargany Market, 2nd floor',
  map_url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('ماركت الفرجانى، الحى الأول، مدينة العبور'),
};
