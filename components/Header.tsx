import { Phone, Cross } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-md">
              <Cross className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Dermatologist <span className="text-blue-600">Indore</span>
              </h1>
            </div>
          </div>

          {/* Contact */}
          <a
            href="tel:+919224503156"
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            <Phone size={18} />
            <span className="hidden sm:inline">+91 92245 03156</span>
          </a>
        </div>
      </div>
    </header>
  );
}
