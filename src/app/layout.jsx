import { Inter } from 'next/font/google'
import clsx from 'clsx'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  title: {
    template: '%s - Mesh Pages',
    default: 'Mesh Pages - Offline mesh network maps and data.',
  },
  description:
    'Mesh Pages is a free, open-source app with offline-first maps and data showing mesh network locations. No Internet connection required.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={clsx('bg-brand-400 antialiased', inter.variable)}>
      <body>{children}</body>
    </html>
  )
}
