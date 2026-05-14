import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AuthProvider from '@/components/AuthProvider'
import { FavoritesProvider } from '@/contexts/FavoritesContext'
import { Toaster } from 'sonner'                          // ← NEW IMPORT

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: { default: 'RentHome — House Rental Service', template: '%s | RentHome' },
  description: 'Find your perfect home to rent.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <FavoritesProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </FavoritesProvider>
        </AuthProvider>
        <Toaster richColors position="top-right" />   {/* ← ADD THIS */}
      </body>
    </html>
  )
}