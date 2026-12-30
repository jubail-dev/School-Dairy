'use client';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="page"><div className="container"><div className="eyebrow">Something went wrong</div><h1>We couldn’t load that part of School Diary.</h1><p className="page-lead">Please try again. If the problem continues, return to the home page.</p><div className="hero-actions"><button className="button primary" onClick={() => reset()}>Try again</button><Link className="button secondary" href="/">Return home</Link></div></div></main>;
}
