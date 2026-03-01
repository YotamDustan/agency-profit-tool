import './globals.css'
import { ReactNode } from 'react'
import Script from 'next/script'

export const metadata = {
  title: 'Agency Profit Calculator',
  description: 'Free calculator for agencies to measure profit, margin and break-even ROAS.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="he">
      <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-J0V5WHX94S"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-J0V5WHX94S');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}