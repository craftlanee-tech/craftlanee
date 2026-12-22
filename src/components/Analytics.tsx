'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';

const gtmId = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-KS6GQSL8';
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID ?? 'zx2crqmxzj';

export default function Analytics() {
  // Admin pages show customer data, so they are never tracked.
  if (usePathname().startsWith('/admin')) return null;

  return (
    <>
      {gtmId ? (
        <Script id="gtm" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+encodeURIComponent(${JSON.stringify(gtmId)});document.head.appendChild(s);`}
        </Script>
      ) : null}
      {clarityId ? (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",${JSON.stringify(clarityId)});`}
        </Script>
      ) : null}
    </>
  );
}
