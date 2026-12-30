'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

export function SignOutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');

  async function signOut() {
    setPending(true);
    setError('');
    try {
      const result = await authClient.signOut();
      if (result.error) {
        setError(result.error.message || 'Unable to sign out.');
        return;
      }
      router.replace('/');
      router.refresh();
    } catch {
      setError('The authentication service is unavailable. Try again.');
    } finally {
      setPending(false);
    }
  }

  return <span className="sign-out-wrap"><button className="button secondary" type="button" onClick={signOut} disabled={pending}>{pending ? 'Signing out…' : 'Sign out'}</button>{error ? <span className="nav-error" role="alert">{error}</span> : null}</span>;
}
