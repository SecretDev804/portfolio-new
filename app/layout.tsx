import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: 'Davies - Personal Portfolio',
  description: 'Davies - Personal Portfolio is a sleek and modern portfolio designed for developers, designers, freelancers, and professionals who want to showcase their work online.',
  icons: {
    icon: '/assets/images/logo/favicon.svg',
    apple: '/assets/images/logo/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/fonts/fonts.css" />
        <link rel="stylesheet" href="/assets/icon/icomoon/style.css" />
      </head>
      <body className="counter-scroll">
        {children}
        
        {/* Load jQuery first */}
        <Script src="/assets/js/jquery.min.js" strategy="beforeInteractive" />
        
        {/* Core libraries */}
        <Script src="/assets/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/slick.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/odometer.min.js" strategy="afterInteractive" />
        
        {/* GSAP */}
        <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollToPlugin.min.js" strategy="afterInteractive" />
        
        {/* Utility scripts */}
        <Script src="/assets/js/infinityslide.js" strategy="afterInteractive" />
        
        {/* Custom init script - loads last and initializes everything */}
        <Script src="/assets/js/init.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
