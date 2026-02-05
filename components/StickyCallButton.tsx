'use client';

import { Phone } from 'lucide-react';
import { formatPhoneNumber } from '@/lib/utils';

interface StickyCallButtonProps {
  phone: string;
  doctorName: string;
}

export default function StickyCallButton({ phone, doctorName }: StickyCallButtonProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-lg md:hidden z-40">
      <a
        href={`tel:${phone}`}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold py-4 px-6 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg"
      >
        <Phone size={20} className="animate-pulse" />
        <span>Call {doctorName.split(' ')[1] || 'Doctor'} Now</span>
      </a>
    </div>
  );
}
