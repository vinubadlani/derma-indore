# Dermatologist Indore - Medical Directory Website

A production-ready, SEO-optimized medical directory website for finding the best dermatologists in Indore.

## Features

- 🎯 SEO optimized for Google rankings
- 📱 Mobile-first responsive design
- 🎨 Premium medical dashboard UI
- 🔍 Search by locality and treatment
- ⭐ Doctor ratings and reviews
- 🗺️ Google Maps integration
- 📊 Schema.org structured data

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase (PostgreSQL)
- **Icons:** Lucide React

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
- Copy `.env.local` and update with your Supabase credentials

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── page.tsx                                    # Homepage
│   ├── dr-[slug]/page.tsx                         # Doctor profile pages
│   ├── dermatologist-in-[locality]/page.tsx       # Locality pages
│   └── dermatologist-for-[treatment]-in-indore/page.tsx  # Treatment pages
├── components/
│   ├── DoctorCard.tsx
│   ├── DoctorProfile.tsx
│   ├── RatingBadge.tsx
│   ├── FilterBar.tsx
│   └── ...
├── lib/
│   ├── supabase.ts    # Supabase client
│   ├── api.ts         # API functions
│   └── utils.ts       # Utility functions
└── types/
    └── index.ts       # TypeScript types
```

## Database

The application uses Supabase with RPC functions:
- `get_all_doctors()` - Get all doctors
- `get_doctor_by_slug(slug)` - Get specific doctor
- `get_doctors_by_locality(locality)` - Get doctors by area
- `get_doctors_by_treatment(tag)` - Get doctors by treatment
- `get_all_localities()` - Get all localities
- `get_all_treatments()` - Get all treatments

## Build for Production

```bash
npm run build
npm start
```

## License

Private - All rights reserved
