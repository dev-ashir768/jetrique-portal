import { Inter } from 'next/font/google'
import localFont from 'next/font/local'
 
export const secondary = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-secondary',
})

export const primary = localFont({
  src: '../public/fonts/PowerGrotesk-Regular.ttf',
  display: 'swap',
  variable: '--font-primary',
})