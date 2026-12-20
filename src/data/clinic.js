// The clinic's real contact details. The site uses these whenever the matching field in
// Dashboard > Settings (or a branch) is empty, so the call and WhatsApp buttons always work.
export const CLINIC = {
  phone: '+20 100 753 3973',
  whatsapp: '+20 100 753 3973',
  // Mobile on the doctor's card, for questions about brain catheterization.
  cath_phone: '01110805581',
  // Second clinic number (doctor's edits, 20 Dec 2026), shown next to the main one.
  phone2: '01226932140',
  // Sharqia health directorate post on the first brain catheterization (Oct 2026). Empty = button hidden.
  directorate_url: '',
  website: 'https://draymanel-sudany.com',
  address_ar: 'مدينة العبور، الحى الأول، أمام سنتر العبور، أعلى ماركت الفرجانى، الدور الثانى (يوجد أسانسير)',
  address_en: 'Obour City, First District, opposite Obour Center, above El Fargany Market, 2nd floor (elevator)',
  // The clinic's own Google Maps profile («دكتور ايمن حسن السودانى», Obour, verified 7 Dec 2026).
  google_place_id: 'ChIJx0RUawAFWBQRWG-g5UMiSTI',
  map_url: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('دكتور ايمن حسن السودانى') + '&query_place_id=ChIJx0RUawAFWBQRWG-g5UMiSTI',
  // Opens the "write a review" box on that profile; same link as the A3 review QR poster.
  review_url: 'https://search.google.com/local/writereview?placeid=ChIJx0RUawAFWBQRWG-g5UMiSTI',
};
