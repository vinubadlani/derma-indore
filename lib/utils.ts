export function generateDoctorSchema(doctor: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: doctor.name,
    telephone: doctor.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: doctor.address,
      addressLocality: doctor.locality,
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: doctor.rating,
      reviewCount: doctor.reviews_count,
      bestRating: 5,
      worstRating: 1,
    },
    geo: doctor.lat && doctor.lng ? {
      '@type': 'GeoCoordinates',
      latitude: doctor.lat,
      longitude: doctor.lng,
    } : undefined,
    openingHoursSpecification: Object.keys(doctor.opening_hours || {}).map((day) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: day.charAt(0).toUpperCase() + day.slice(1),
      opens: doctor.opening_hours[day]?.split(' - ')[0] || '',
      closes: doctor.opening_hours[day]?.split(' - ')[1] || '',
    })),
  };
}

export function getInitials(name: string): string {
  const parts = name.split(' ');
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\+91-)?(\d{5})(\d{5})/, '+91 $2 $3');
}

export function slugToTitle(slug: string | undefined): string {
  if (!slug) return '';
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
