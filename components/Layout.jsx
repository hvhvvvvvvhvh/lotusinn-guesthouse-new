import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { optimizedImageUrl, imageSourceSet } from './SiteImage';
import styles from '../styles/public.module.css';
import homeStyles from '../styles/Home.module.css';
import Footer from './Footer';
import theme from '../styles/PublicTheme.module.css';
import SiteHeader from './SiteHeader';

export default function Layout({ children, initialLayout, images }) {
  const { pathname } = useRouter();
  const [siteData, setSiteData] = useState(() => initialLayout ? { layout: initialLayout } : null);
  const isHome = pathname === '/';


  useEffect(() => {
    if (initialLayout) { setSiteData({ layout: initialLayout }); return; }
    fetch('/api/site-data?dataset=site')
      .then((res) => { if (!res.ok) throw new Error('Unable to load website content.'); return res.json(); })
      .then(setSiteData)
      .catch((err) => console.error('Failed to load site data:', err));
  }, [initialLayout]);


  const header = siteData?.layout?.header;
  const footer = siteData?.layout?.footer;
  const banner = images?.hero;

  return (
    <div className={[isHome ? styles.surface : '', homeStyles.homeShell, theme.publicSite].filter(Boolean).join(' ')}><div className="site-shell" style={images ? {
      '--site-hero-image': `url(${JSON.stringify(optimizedImageUrl(images.hero))})`,
      '--booking-hero-image': `url(${JSON.stringify(optimizedImageUrl(images.bookingHero))})`,
      '--contact-hero-image': `url(${JSON.stringify(optimizedImageUrl(images.contactHero))})`,
    } : undefined}>
      {banner && isHome && <Head><link rel="preload" as="image" href={optimizedImageUrl(banner)} imageSrcSet={imageSourceSet(banner)} imageSizes="(max-width: 760px) 100vw, 1400px" /></Head>}
      <SiteHeader header={header} />

      {children}

      <Footer footer={footer} logo={header?.logo} />
    </div></div>
  );
}
