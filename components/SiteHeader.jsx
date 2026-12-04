import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import SiteImage from './SiteImage';
import s from '../styles/SiteHeader.module.css';

export default function SiteHeader({ header }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const close = () => setOpen(false);
    router.events.on('routeChangeStart', close);
    return () => router.events.off('routeChangeStart', close);
  }, [router.events]);
  useEffect(() => {
    if (!open) return;
    const escape = event => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, [open]);
  return <header className={s.header} aria-label="Website header">
    <div className={s.bar}>
      <Link href="/" className={s.logo} onClick={() => setOpen(false)} aria-label="Lotus Inn home"><SiteImage src={header?.logo || '/images/LotusInnLogo.png'} alt="Lotus Inn Guest House" loading="eager" sizes="162px"/></Link>
      <button ref={toggle} type="button" className={s.toggle} aria-label="Toggle navigation menu" aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(value => !value)}><span aria-hidden="true">{open ? '×' : '☰'}</span></button>
      <nav id="main-navigation" className={`${s.menu} ${open ? s.open : ''}`} aria-label="Main navigation">
        {(header?.menu || []).map(item => <Link key={item.path} href={item.path} onClick={() => setOpen(false)} aria-current={router.pathname === item.path ? 'page' : undefined}>{item.label}</Link>)}
        <Link href={header?.bookNow?.href || '/book-now'} className={s.book} onClick={() => setOpen(false)}>{header?.bookNow?.label || 'Book Now'}<span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  </header>;
}
