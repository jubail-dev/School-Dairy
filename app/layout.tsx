import type { Metadata } from 'next';
import Link from 'next/link';

import { SiteNav } from '@/components/site-nav';
import './globals.css';

export const metadata: Metadata = {
  title: 'School Diary | Connected learning for every school',
  description: 'A secure digital diary and school management platform for students, families, teachers, and coordinators.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header className="site-header"><div className="container nav"><SiteNav /></div></header>{children}<footer className="site-footer"><div className="container footer-grid"><div><Link href="/" className="brand"><span className="brand-mark">S</span>School Diary</Link><p>One calm, connected place for the school day—from the first lesson to the final report.</p></div><div><h3>Explore</h3><p><Link href="/about">About us</Link></p><p><Link href="/features">Platform features</Link></p><p><Link href="/contact">Contact</Link></p></div><div><h3>Contact</h3><p>hello@schooldiary.example</p><p>+880 1 2345 67890</p><p>Dhaka, Bangladesh</p></div></div></footer></body></html>;
}
