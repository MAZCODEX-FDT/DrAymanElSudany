import { Link } from 'react-router-dom';
import { useLang } from '@/i18n';
import { cn } from '@/lib/cn';

/** One line under the booking and referral forms linking the privacy policy and terms of use. */
export function FormConsent({ referral = false, className }) {
  const { lang, to } = useLang();
  const link = 'font-medium text-deep underline underline-offset-4 hover:text-calm';
  if (lang === 'en') {
    return (
      <p className={cn('text-sm leading-relaxed text-ink/65', className)}>
        By sending {referral ? 'this referral you confirm the patient agreed to share their details, and you accept' : 'this request you accept'} our{' '}
        <Link to={to('/privacy')} className={link}>privacy policy</Link> and{' '}
        <Link to={to('/terms')} className={link}>terms of use</Link>. We use your details only to arrange the visit.
      </p>
    );
  }
  return (
    <p className={cn('text-sm leading-relaxed text-ink/65', className)}>
      بإرسال {referral ? 'التحويل بتأكد إن المريض موافق على مشاركة بياناته، وموافق على' : 'الطلب أنت موافق على'}{' '}
      <Link to={to('/privacy')} className={link}>سياسة الخصوصية</Link> و
      <Link to={to('/terms')} className={link}>شروط الاستخدام</Link>. بنستخدم بياناتك لترتيب الزيارة بس.
    </p>
  );
}
