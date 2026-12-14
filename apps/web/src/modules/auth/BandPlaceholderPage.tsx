import { Navigate, useParams } from 'react-router-dom';
import { bandForGrade, BAND_LABEL, type Band } from '@als/shared-types';
import { useSession } from '@/app/session';
import { AuthShell } from './AuthShell';
import { NoAccessPage } from './BlockedPages';
import { useSignOut } from './useSignOut';

/** Other bands (Classes 6–12) are built by other modules; this keeps routing honest until they exist. */
export default function BandPlaceholderPage() {
  const { band } = useParams();
  const me = useSession((s) => s.me)!;
  const { signOut } = useSignOut();
  const mine = bandForGrade(me.enrolledGrade);
  if (me.role !== 'student' || !mine) return <NoAccessPage />;
  if (band !== mine) return <Navigate to={`/student/${mine}`} replace />;
  return (
    <AuthShell title={`Hi ${me.user.firstName}!`} lead={`Your ${BAND_LABEL[mine as Band]} portal is coming soon.`}>
      <p>You're in Class {me.enrolledGrade}. This portal is for Classes 1–5, so your own space will open here when it is ready.</p>
      <div className="als-auth-row">
        <button type="button" className="als-auth-btn secondary" onClick={signOut}>Log out</button>
      </div>
    </AuthShell>
  );
}
