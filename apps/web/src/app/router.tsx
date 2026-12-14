import { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { studentHomePath } from '@als/shared-types';
import { RequireSession, RequireStudentBand } from './guards';
import { useSession } from './session';
import { LoginPage } from '@/modules/auth/LoginPage';

const ChangePasswordPage = lazy(() => import('@/modules/auth/ChangePasswordPage'));
const BandPlaceholderPage = lazy(() => import('@/modules/auth/BandPlaceholderPage'));
const VerifyCertificatePage = lazy(() => import('@/modules/public/VerifyCertificatePage'));
const PrimaryRoutes = lazy(() => import('@primary/routes'));
const NotFoundPage = lazy(() => import('@/modules/auth/BlockedPages').then((m) => ({ default: m.NotFoundPage })));

function Lazy() {
  return (
    <Suspense fallback={<div className="als-boot" role="status">Loading…</div>}>
      <Outlet />
    </Suspense>
  );
}

function RootRedirect() {
  const me = useSession((s) => s.me);
  return <Navigate to={me ? studentHomePath(me.enrolledGrade) : '/login'} replace />;
}

export const router = createBrowserRouter([
  {
    element: <Lazy />,
    children: [
      { path: '/', element: <RootRedirect /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/certificates/verify/:code', element: <VerifyCertificatePage /> },
      { path: '/change-password', element: <RequireSession><ChangePasswordPage /></RequireSession> },
      {
        path: '/student/primary/*',
        element: (
          <RequireSession>
            <RequireStudentBand band="primary">
              <PrimaryRoutes />
            </RequireStudentBand>
          </RequireSession>
        ),
      },
      { path: '/student/:band/*', element: <RequireSession><BandPlaceholderPage /></RequireSession> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
