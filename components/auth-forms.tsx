'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';

import { authClient } from '@/lib/auth-client';
import { dashboardForRole, isRole, PUBLIC_REGISTRATION_ROLES, type PublicRegistrationRole, type Role } from '@/lib/roles';

const registrationSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(120, 'Name must be 120 characters or fewer.'),
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.').max(128, 'Password must be 128 characters or fewer.'),
  role: z.enum(PUBLIC_REGISTRATION_ROLES),
});

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(1, 'Enter your password.'),
});

type RegistrationValues = z.infer<typeof registrationSchema>;

function roleFromUser(user: unknown): Role | null {
  if (!user || typeof user !== 'object' || !('role' in user)) return null;
  const role = user.role;
  return typeof role === 'string' && isRole(role) ? role : null;
}

function errorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') return error.message;
  return fallback;
}

function AuthCard({ children, eyebrow, title, description }: { children?: React.ReactNode; eyebrow: string; title: string; description: string }) {
  return <main className="auth-page"><div className="container"><div className="auth-card"><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="auth-description">{description}</p>{children}</div></div></main>;
}

function Field({ label, name, type = 'text', value, onChange, error, autoComplete, required = true }: { label: string; name: string; type?: string; value: string; onChange: (value: string) => void; error?: string; autoComplete?: string; required?: boolean }) {
  return <label className="form-field">{label}<input name={name} type={type} value={value} onChange={(event) => onChange(event.target.value)} autoComplete={autoComplete} required={required} aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined} />{error ? <span id={`${name}-error`} className="field-error">{error}</span> : null}</label>;
}

function SubmitButton({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return <button className="button primary auth-submit" type="submit" disabled={pending}>{pending ? 'Please wait…' : children}</button>;
}

export function LoginForm() {
  const router = useRouter();
  const session = authClient.useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const role = roleFromUser(session.data?.user);
    if (role) router.replace(dashboardForRole(role));
  }, [router, session.data]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Check your login details.');
      return;
    }
    setPending(true);
    try {
      const result = await authClient.signIn.email({ ...parsed.data, rememberMe: true });
      if (result.error) {
        setError(errorMessage(result.error, 'Unable to sign in. Check your email and password.'));
        return;
      }
      const role = roleFromUser(result.data?.user);
      if (!role) {
        setError('Your account does not have a valid School Diary role. Contact an administrator.');
        return;
      }
      router.replace(dashboardForRole(role));
      router.refresh();
    } catch (caught) {
      setError(errorMessage(caught, 'The authentication service is unavailable. Try again later.'));
    } finally {
      setPending(false);
    }
  }

  if (session.isPending) return <AuthCard eyebrow="Member access" title="Checking your session…" description="Please wait while we confirm your account status." />;

  return <AuthCard eyebrow="Member access" title="Welcome back." description="Sign in with your School Diary email and password."><form onSubmit={submit} noValidate><Field label="Email address" name="email" type="email" value={email} onChange={setEmail} autoComplete="email" /><Field label="Password" name="password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />{error ? <p className="form-error" role="alert">{error}</p> : null}<SubmitButton pending={pending}>Log in</SubmitButton></form><p className="auth-switch">Need an account? <Link href="/register">Register as a Student or Parent</Link></p></AuthCard>;
}

export function RegisterForm() {
  const router = useRouter();
  const session = authClient.useSession();
  const [values, setValues] = useState<RegistrationValues>({ name: '', email: '', password: '', role: 'STUDENT' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const role = roleFromUser(session.data?.user);
    if (role) router.replace(dashboardForRole(role));
  }, [router, session.data]);

  function update<K extends keyof RegistrationValues>(key: K, value: RegistrationValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    const parsed = registrationSchema.safeParse(values);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Check the registration details.');
      return;
    }
    setPending(true);
    try {
      const result = await authClient.signUp.email({
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
        role: parsed.data.role,
      } as Parameters<typeof authClient.signUp.email>[0]);
      if (result.error) {
        setError(errorMessage(result.error, 'Unable to create your account.'));
        return;
      }
      const role = roleFromUser(result.data?.user);
      if (role) {
        router.replace(dashboardForRole(role));
        router.refresh();
        return;
      }
      setSuccess('Your account was created. You can now sign in.');
    } catch (caught) {
      setError(errorMessage(caught, 'The authentication service is unavailable. Try again later.'));
    } finally {
      setPending(false);
    }
  }

  if (session.isPending) return <AuthCard eyebrow="Join your school" title="Checking your session…" description="Please wait while we confirm your account status." />;

  return <AuthCard eyebrow="Join your school" title="Start with School Diary." description="Create a Student or Parent account. School staff accounts are created through secure administrative procedures."><form onSubmit={submit} noValidate><Field label="Full name" name="name" value={values.name} onChange={(value) => update('name', value)} autoComplete="name" /><Field label="Email address" name="email" type="email" value={values.email} onChange={(value) => update('email', value)} autoComplete="email" /><Field label="Password" name="password" type="password" value={values.password} onChange={(value) => update('password', value)} autoComplete="new-password" /><label className="form-field">Account type<select name="role" value={values.role} onChange={(event) => update('role', event.target.value as PublicRegistrationRole)}><option value="STUDENT">Student</option><option value="PARENT">Parent</option></select><span className="field-help">Admin, Teacher, and Activity Coordinator accounts cannot be created here.</span></label>{error ? <p className="form-error" role="alert">{error}</p> : null}{success ? <p className="form-success" role="status">{success} <Link href="/login">Log in</Link></p> : null}<SubmitButton pending={pending}>Create account</SubmitButton></form><p className="auth-switch">Already registered? <Link href="/login">Log in</Link></p></AuthCard>;
}
