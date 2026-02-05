import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Best Dermatologist in Indore - Skin Specialist Doctor",
  description: "Find the best dermatologists in Indore. Read reviews, check ratings, and book appointments with top skin specialists for acne, hair fall, pigmentation and more.",
  keywords: "dermatologist indore, best dermatologist in indore, skin specialist indore, skin doctor indore",
  openGraph: {
    title: "Best Dermatologist in Indore",
    description: "Find top-rated dermatologists in Indore with verified reviews and ratings",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo */}
              <Link href="/" className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div>
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Dermatologist Indore
                  </h1>
                  <p className="text-xs text-gray-500 font-medium">Trusted Skin Care Directory</p>
                </div>
              </Link>

              {/* Navigation */}
              <nav className="hidden md:flex items-center space-x-1">
                <Link 
                  href="/" 
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all"
                >
                  Home
                </Link>
                <Link 
                  href="/doctors" 
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all"
                >
                  All Doctors
                </Link>
                <Link 
                  href="/doctors" 
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all"
                >
                  Treatments
                </Link>
              </nav>

              {/* CTA Button */}
              <div className="hidden sm:block">
                <Link 
                  href="/doctors" 
                  className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md hover:shadow-lg"
                >
                  Find Doctor
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </header>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* About Column */}
              <div>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-lg">Dermatologist Indore</h3>
                </div>
                <p className="text-gray-400 text-sm">
                  Your trusted directory for finding the best dermatologists in Indore. Verified reviews and ratings.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                  <li><Link href="/doctors" className="hover:text-white transition-colors">All Doctors</Link></li>
                  <li><Link href="/doctors" className="hover:text-white transition-colors">Treatments</Link></li>
                  <li><Link href="/doctors" className="hover:text-white transition-colors">Localities</Link></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="font-bold text-lg mb-4">Connect</h3>
                <p className="text-gray-400 text-sm mb-4">
                  Indore, Madhya Pradesh, India
                </p>
                <div className="flex space-x-3">
                  <div className="w-8 h-8 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer transition-all">
                    <span className="text-xs">f</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer transition-all">
                    <span className="text-xs">t</span>
                  </div>
                  <div className="w-8 h-8 bg-gray-700 hover:bg-blue-600 rounded-full flex items-center justify-center cursor-pointer transition-all">
                    <span className="text-xs">in</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
              <p>&copy; 2026 Dermatologist Indore. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
