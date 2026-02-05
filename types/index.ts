export interface Doctor {
  id: string;
  name: string;
  slug: string;
  phone: string;
  address: string;
  locality: string;
  lat: number;
  lng: number;
  opening_hours: OpeningHours;
  rating: number;
  reviews_count: number;
  tags: string[];
  reviews: Review[];
}

export interface OpeningHours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
}

export interface Review {
  id: string;
  patient_name: string;
  rating: number;
  comment: string;
  tags: string[];
  created_at: string;
}

export interface Locality {
  name: string;
  slug: string;
  doctor_count: number;
}

export interface Treatment {
  name: string;
  slug: string;
  doctor_count: number;
}
