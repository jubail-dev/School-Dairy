import Link from 'next/link';
export default function NotFound() { return <main className="page"><div className="container"><div className="eyebrow">404</div><h1>That page is not in today’s diary.</h1><p className="page-lead">The address may have changed, or the page may not have been added yet.</p><Link className="button primary" href="/">Return home</Link></div></main>; }
