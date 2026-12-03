import './globals.css'
import { Barlow_Condensed, DM_Sans } from 'next/font/google'

const sans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans' })
// tall poster type for headings, labels and buttons
const display = Barlow_Condensed({ subsets: ['latin'], weight: ['600', '700', '800', '900'], variable: '--font-display' })

export const metadata = {
  title: 'Enrico Zamarripa | Portfolio',
  description:
    'Enrico Zamarripa: software developer and Electrical Engineering student at CSUF.',
}

export const viewport = { themeColor: '#080808' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="min-h-screen font-sans text-cream antialiased">{children}</body>
    </html>
  )
}
