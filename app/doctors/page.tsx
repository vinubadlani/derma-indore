'use client';

import { useState, useEffect } from 'react';
import { getAllDoctors } from '@/lib/api';
import { Doctor } from '@/types';
import Pagination from '@/components/Pagination';
import { Search, Star, MapPin } from 'lucide-react';
import Link from 'next/link';

const ITEMS_PER_PAGE = 20;

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [minRating, setMinRating] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await getAllDoctors();
        setDoctors(data);
      } catch (error) {
        console.error('Error fetching doctors:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchDoctors();
  }, []);

  // Filter doctors
  const filteredDoctors = doctors.filter(doctor => {
    const matchesRating = doctor.rating >= minRating;
    const matchesSearch = searchQuery === '' || 
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesRating && matchesSearch;
  });

  // Pagination
  const totalPages = Math.ceil(filteredDoctors.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentDoctors = filteredDoctors.slice(startIndex, endIndex);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [minRating, searchQuery]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading doctors...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              All Dermatologists in Indore
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
              Browse through {doctors.length} verified dermatologists in Indore
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name, locality, or treatment..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Star size={18} className="text-blue-600" />
              <span className="font-medium text-gray-700">Filter by Rating:</span>
            </div>
            <div className="flex gap-2">
              {[0, 4.0, 4.5, 4.8].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setMinRating(rating)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    minRating === rating
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {rating === 0 ? 'All' : `${rating}+`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{startIndex + 1}-{Math.min(endIndex, filteredDoctors.length)}</span> of <span className="font-semibold text-gray-900">{filteredDoctors.length}</span> dermatologists
            {minRating > 0 && ` with ${minRating}+ rating`}
          </p>
        </div>

        {/* Doctors List */}
        {currentDoctors.length > 0 ? (
          <>
            <div className="max-w-5xl mx-auto space-y-4 mb-8">
              {currentDoctors.map((doctor, index) => {
                const colors = [
                  'bg-blue-500',
                  'bg-purple-500',
                  'bg-green-500',
                  'bg-orange-500',
                  'bg-pink-500',
                ];
                const colorClass = colors[index % colors.length];
                const initials = doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2);
                const topTags = doctor.tags.slice(0, 3);

                return (
                  <div 
                    key={doctor.id} 
                    className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 overflow-hidden group"
                  >
                    <div className="flex items-center gap-4 p-4">
                      {/* Avatar */}
                      <div className={`w-16 h-16 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0 shadow-md`}>
                        <span className="text-white text-xl font-bold">{initials}</span>
                      </div>

                      {/* Doctor Info */}
                      <div className="flex-1 min-w-0">
                        <Link href={`/${doctor.slug}`}>
                          <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1">
                            {doctor.name}
                          </h3>
                        </Link>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                          <MapPin size={14} className="flex-shrink-0" />
                          <span className="line-clamp-1">{doctor.locality}, Indore</span>
                        </div>
                        {topTags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {topTags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded font-medium"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 px-3 py-2 bg-green-50 rounded-lg flex-shrink-0">
                        <Star size={16} className="fill-green-600 text-green-600" />
                        <span className="text-lg font-bold text-gray-900">{doctor.rating}</span>
                      </div>

                      {/* View Profile Button */}
                      <Link 
                        href={`/${doctor.slug}`}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-all flex-shrink-0"
                      >
                        View Profile
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No doctors found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
