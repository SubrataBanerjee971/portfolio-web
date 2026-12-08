import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'

import './globals.css'

const roxaine = localFont({
  src: [
    {
      path: '../public/fonts/RoxaineSerif_PERSONAL_USE_ONLY.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/RoxaineSerifItalic_PERSONAL_USE_ONLY.otf',
      weight: '400',
      style: 'italic',
    },
  ],
  variable: '--font-roxaine',
})

export const metadata: Metadata = {
  title: 'Subrata Banerjee — Full-Stack Software Developer',
  description:
    'Portfolio of Subrata Banerjee — MERN Stack & Next.js Developer, MCA @ MSIT, Software Developer building scalable, intuitive digital products.',
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={roxaine.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  )
}
