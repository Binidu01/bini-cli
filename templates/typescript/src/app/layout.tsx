import React from 'react'
import './globals.css'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Bini.js',
  alternateName: 'Bini',
  url: 'https://bini.js.org/',
}

export const head = {
  title: '{{APP_NAME}}',
  meta: [
    { name: 'description', content: 'Modern React application built with Bini.js' },
    { name: 'keywords', content: 'Bini.js, React, Vite' },
    { name: 'theme-color', content: '#00CFFF' },

    { property: 'og:site_name', content: '{{APP_NAME}}' },
    { property: 'og:title', content: '{{APP_NAME}}' },
    { property: 'og:description', content: 'Modern React application built with Bini.js' },
    { property: 'og:image', content: '/og-image.png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },

    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: '{{APP_NAME}}' },
    { name: 'twitter:creator', content: '@binidu01' },
    { name: 'twitter:image', content: '/og-image.png' },
  ],
  link: [
    { rel: 'manifest', href: '/site.webmanifest' },
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
  ],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(jsonLd) }],
}

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode
  modal?: React.ReactNode
}) {
  return (
    <React.Fragment>
      {children}
      {modal}
    </React.Fragment>
  )
}