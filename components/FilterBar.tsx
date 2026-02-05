'use client';

import { useState } from 'react';
import { Star, ChevronDown, Users } from 'lucide-react';

interface FilterBarProps {
  onFilterChange: (minRating: number) => void;
  totalCount: number;
}

export default function FilterBar({ onFilterChange, totalCount }: FilterBarProps) {
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleRatingChange = (rating: number) => {
    setSelectedRating(rating);
    onFilterChange(rating);
    setIsOpen(false);
  };

  const ratingOptions = [
    { value: 0, label: 'All Ratings' },
    { value: 4.0, label: '4.0+ Stars' },
    { value: 4.5, label: '4.5+ Stars' },
    { value: 4.8, label: '4.8+ Stars' },
  ];

  const selectedOption = ratingOptions.find(opt => opt.value === selectedRating) || ratingOptions[0];

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
      {/* Filter Dropdown */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 bg-white px-5 py-3 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all min-w-[180px]"
        >
          <Star size={18} className="text-blue-600" />
          <span className="font-medium text-gray-700">{selectedOption.label}</span>
          <ChevronDown size={18} className={`text-gray-500 transition-transform ml-auto ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full mt-2 w-full bg-white rounded-xl border border-gray-200 shadow-lg z-20 overflow-hidden">
              {ratingOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleRatingChange(option.value)}
                  className={`w-full text-left px-5 py-3 hover:bg-blue-50 transition-colors ${
                    selectedRating === option.value ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Count Badge */}
      <div className="flex items-center gap-2 text-gray-600">
        <Users size={18} className="text-blue-600" />
        <span className="font-semibold text-gray-900">{totalCount}</span>
        <span>Dermatologists</span>
      </div>
    </div>
  );
}
