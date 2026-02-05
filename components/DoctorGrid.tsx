'use client';

import { useMemo } from 'react';
import { Doctor } from '@/types';
import DoctorCard from './DoctorCard';

interface DoctorGridProps {
  doctors: Doctor[];
  minRating: number;
}

export default function DoctorGrid({ doctors, minRating }: DoctorGridProps) {
  const filteredDoctors = useMemo(() => {
    if (minRating === 0) return doctors;
    return doctors.filter(doctor => doctor.rating >= minRating);
  }, [doctors, minRating]);

  if (filteredDoctors.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No doctors found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredDoctors.map((doctor) => (
        <DoctorCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
}
