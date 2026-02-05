import { Phone, MapPin, Clock, Star, ExternalLink } from 'lucide-react';
import { Doctor } from '@/types';
import { getInitials, formatPhoneNumber, generateDoctorSchema } from '@/lib/utils';
import RatingBadge from './RatingBadge';

interface DoctorProfileProps {
  doctor: Doctor;
}

const gradients = [
  'gradient-avatar',
  'gradient-avatar-alt',
  'gradient-avatar-blue',
  'gradient-avatar-green',
  'gradient-avatar-orange',
];

export default function DoctorProfile({ doctor }: DoctorProfileProps) {
  const gradientClass = gradients[Math.abs(doctor.name.charCodeAt(0) % gradients.length)];
  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

  return (
    <div className="space-y-6">
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateDoctorSchema(doctor)) }}
      />

      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          <div className={`w-24 h-24 rounded-full ${gradientClass} flex items-center justify-center flex-shrink-0`}>
            <span className="text-white text-3xl font-bold">{getInitials(doctor.name)}</span>
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-3">{doctor.name}</h1>
            <div className="mb-4">
              <RatingBadge rating={doctor.rating} reviewsCount={doctor.reviews_count} size="lg" />
            </div>
            <div className="flex items-start gap-2 text-gray-700">
              <MapPin size={20} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">{doctor.address}</p>
                <p className="text-sm text-gray-600">{doctor.locality}, Indore</p>
              </div>
            </div>
          </div>
        </div>

        {/* Map Link */}
        {doctor.lat && doctor.lng && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${doctor.lat},${doctor.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <ExternalLink size={18} />
              <span>View on Google Maps</span>
            </a>
          </div>
        )}
      </div>

      {/* Opening Hours */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Clock size={24} className="text-blue-600" />
          Opening Hours
        </h2>
        <div className="space-y-2">
          {days.map((day) => (
            <div key={day} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
              <span className="font-medium text-gray-700 capitalize">{day}</span>
              <span className={`${doctor.opening_hours[day as keyof typeof doctor.opening_hours] === 'Closed' ? 'text-red-600' : 'text-gray-900'}`}>
                {doctor.opening_hours[day as keyof typeof doctor.opening_hours] || 'Closed'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Treatment Tags */}
      {doctor.tags.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Specializations</h2>
          <div className="flex flex-wrap gap-2">
            {doctor.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg font-medium text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      {doctor.reviews.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Patient Reviews</h2>
          <div className="space-y-4">
            {doctor.reviews.map((review) => (
              <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.patient_name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(review.created_at).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <p className="text-gray-700 mb-2">{review.comment}</p>
                {review.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {review.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
