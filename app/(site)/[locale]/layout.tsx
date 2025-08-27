import { Geist, Geist_Mono } from 'next/font/google'
import '@/app/globals.css'
import { LOCALES } from '@/lib/optimizely/utils/language'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import Script from 'next/script' // **[1] Add this import**

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export function generateStaticParams() {
  try {
    return LOCALES.map((locale) => ({ locale }))
  } catch (e) {
    console.error(e)
    return []
  }
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {
  const { locale } = await params
  return (
      <html lang={locale}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
          >
              {/* **[2] Add this section for GA4 Script** */}
              <Script
                  src="https://www.googletagmanager.com/gtag/js?id=G-9DJ5B5459C"
                  strategy="afterInteractive"
              />
              <Script id="google-analytics" strategy="afterInteractive">
                  {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9DJ5B5459C');
          `}
              </Script>
              {/* **[3] Add this section for Hotjar Script** */}
              <Script id="hotjar" strategy="afterInteractive">
                  {`
            (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:6499351, hjsv: 6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
              </Script>
        <Header locale={locale} />
        <main className="container mx-auto min-h-screen px-4">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  )
}
