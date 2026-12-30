import Link from 'next/link';
export default function UnauthorizedPage() { return <main className="page"><div className="container"><div className="eyebrow">401 · Sign in required</div><h1>Please sign in to continue.</h1><p className="page-lead">This area is reserved for members of the school community.</p><Link className="button primary" href="/login">Go to login</Link></div></main>; }
