import Link from 'next/link';
import { BookOpen, ClipboardCheck, GraduationCap, MessagesSquare, Sparkles, Users } from 'lucide-react';

const features = [
  ['Digital diary', 'Keep every lesson, instruction, and resource easy to find.', BookOpen],
  ['Smart attendance', 'Give families a clear, timely view of the school day.', ClipboardCheck],
  ['Homework clarity', 'Track deadlines, submissions, feedback, and progress in one place.', GraduationCap],
  ['Family connection', 'Make parent–teacher communication more useful and less noisy.', MessagesSquare],
  ['AI learning support', 'Offer guided explanations and study planning with permission-aware AI.', Sparkles],
  ['One school view', 'Bring academic and extracurricular activity into a shared record.', Users],
] as const;

export default function HomePage() {
  return <main><section className="hero"><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow">A better school day, connected</div><h1>The digital diary families actually want to use.</h1><p>School Diary brings teachers, students, parents, and school teams into one thoughtful platform for learning, communication, and progress.</p><div className="hero-actions"><Link className="button primary" href="/register">Get started</Link><Link className="button secondary" href="/features">Explore features</Link></div></div><div className="hero-card"><div className="diary-sheet"><div className="eyebrow">Today · Class 8A</div><h3>Fractions in real life</h3><p>Explore equivalent fractions through recipes and measurement.</p>{['Lesson notes shared', 'Homework due Friday', 'Parent update ready'].map((item) => <div className="sheet-row" key={item}><span className="sheet-dot" /><span>{item}</span></div>)}</div></div></div></section><section className="section alt"><div className="container"><div className="section-heading"><div className="eyebrow">Everything in rhythm</div><h2>Less chasing. More learning.</h2><p>The essentials are connected, so each person can focus on the work that belongs to them.</p></div><div className="grid">{features.map(([title, description, Icon]) => <article className="card" key={title}><span className="icon"><Icon size={19} /></span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section><section className="section"><div className="container"><div className="section-heading"><div className="eyebrow">Designed for trust</div><h2>Clear records. Human decisions.</h2><p>School Diary is built around role-aware access, real school records, and useful assistance—so families see what they should, teachers stay in control, and administrators can act with confidence.</p></div><div className="hero-actions"><Link className="button primary" href="/about">Why School Diary</Link><Link className="button secondary" href="/contact">Talk to us</Link></div></div></section></main>;
}
