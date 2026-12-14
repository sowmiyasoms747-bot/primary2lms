import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { LoginRequestSchema, useLogin, type ApiError, type LoginRequest } from '@als/api-client';
import { studentHomePath } from '@als/shared-types';
import { useSession } from '@/app/session';
import { AuthShell } from './AuthShell';

function loginErrorText(e: ApiError): string {
  switch (e.kind) {
    case 'unauthorized':
    case 'invalid':
      return 'That School ID, Student ID or password is not right. Please check and try again.';
    case 'rate_limited':
      return 'Too many tries. Please wait a few minutes, or ask your teacher for help.';
    case 'offline':
      return 'You are offline. Connect to the internet and try again.';
    default:
      return 'Something went wrong on our side. Please try again.';
  }
}

/** Only allow same-site paths as a post-login destination. */
function safeNext(next: string | null): string | null {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : null;
}

export function LoginPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { status, me, loadMe } = useSession();
  const login = useLogin();
  const form = useForm<LoginRequest>({ resolver: zodResolver(LoginRequestSchema), defaultValues: { schoolId: '', userId: '', password: '' } });
  const next = safeNext(params.get('next'));

  if (status === 'authenticated' && me) return <Navigate to={next ?? studentHomePath(me.enrolledGrade)} replace />;

  const onSubmit = form.handleSubmit((values) =>
    login.mutate(values, {
      onSuccess: async (res) => {
        form.reset({ ...values, password: '' });
        await loadMe();
        if (res.mustChangePassword) navigate('/change-password', { replace: true });
        else navigate(next ?? studentHomePath(res.enrolledGrade), { replace: true });
      },
    }),
  );
  const err = form.formState.errors;

  return (
    <AuthShell title="Welcome back!" lead="Sign in with the details your school gave you.">
      {params.get('expired') && !login.error && (
        <p className="als-auth-note" role="status">Your session ended. Please sign in again.</p>
      )}
      {login.error && <p className="als-auth-alert" role="alert">{loginErrorText(login.error)}</p>}
      <form onSubmit={onSubmit} noValidate>
        <label>
          School ID
          <input autoComplete="organization" autoCapitalize="characters" aria-invalid={!!err.schoolId} {...form.register('schoolId')} />
          {err.schoolId && <span className="als-field-error">{err.schoolId.message}</span>}
        </label>
        <label>
          Student ID
          <input autoComplete="username" autoCapitalize="characters" aria-invalid={!!err.userId} {...form.register('userId')} />
          {err.userId && <span className="als-field-error">{err.userId.message}</span>}
        </label>
        <label>
          Password
          <input type="password" autoComplete="current-password" aria-invalid={!!err.password} {...form.register('password')} />
          {err.password && <span className="als-field-error">{err.password.message}</span>}
        </label>
        <button className="als-auth-btn" type="submit" disabled={login.isPending}>
          {login.isPending ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="als-auth-hint">Forgot your password? Ask your class teacher to reset it.</p>
      </form>
    </AuthShell>
  );
}
