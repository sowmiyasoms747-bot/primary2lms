import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { bandForGrade, studentHomePath, type Band } from '@als/shared-types';
import { useSession } from './session';
import { SubscriptionExpiredPage, NoAccessPage, UnreachablePage } from '@/modules/auth/BlockedPages';

/** Requires a signed-in user. Also enforces the first-login password change and the expired-subscription screen. */
export function RequireSession({ children }: { children: ReactNode }) {
  const { status, me, expired } = useSession();
  const loc = useLocation();
  if (status === 'unreachable') return <UnreachablePage />;
  if (status !== 'authenticated' || !me) {
    const next = encodeURIComponent(loc.pathname + loc.search);
    return <Navigate to={`/login?next=${next}${expired ? '&expired=1' : ''}`} replace />;
  }
  if (me.mustChangePassword && loc.pathname !== '/change-password') return <Navigate to="/change-password" replace />;
  if (me.subscriptionExpired) return <SubscriptionExpiredPage />;
  return <>{children}</>;
}

/** The UI is not security: this only routes students to the right portal. The API enforces access. */
export function RequireStudentBand({ band, children }: { band: Band; children: ReactNode }) {
  const me = useSession((s) => s.me)!;
  if (me.role !== 'student') return <NoAccessPage />;
  if (bandForGrade(me.enrolledGrade) !== band) return <Navigate to={studentHomePath(me.enrolledGrade)} replace />;
  return <>{children}</>;
}
