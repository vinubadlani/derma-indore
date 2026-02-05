# Installation & Setup Guide

## ✅ Database Setup Complete

Your Supabase database is fully configured with:
- ✅ 5 doctors with complete profiles
- ✅ 12 patient reviews
- ✅ 5 localities (Vijay Nagar, Palasia, MG Road, Saket Nagar, AB Road)
- ✅ 6 treatments (Acne, Hair Fall, Pigmentation, Fungal Infection, Eczema, Psoriasis)
- ✅ All RPC functions ready
- ✅ Indexes for performance
- ✅ Triggers for auto-updating ratings

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd "C:\project\derma indore"
npm install
```

### 2. Environment Variables

Your `.env.local` file is already configured with:
- Supabase URL: `https://preqthotdoqokunvzpzn.supabase.co`
- Anon Key: Already set ✅

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site!

### 4. Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
derma indore/
├── app/
│   ├── page.tsx                                        # Homepage
│   ├── dr-[slug]/page.tsx                             # Doctor profiles
│   ├── dermatologist-in-[locality]/page.tsx           # Locality pages
│   └── dermatologist-for-[treatment]-in-indore/page.tsx # Treatment pages
├── components/
│   ├── DoctorCard.tsx          # Doctor listing card
│   ├── DoctorProfile.tsx       # Full doctor profile
│   ├── DoctorGrid.tsx          # Grid layout with filtering
│   ├── RatingBadge.tsx         # Star rating component
│   ├── FilterBar.tsx           # Rating filter
│   ├── SEOContentSection.tsx   # SEO content blocks
│   ├── LocalityLinks.tsx       # Locality navigation
│   ├── TreatmentLinks.tsx      # Treatment navigation
│   └── StickyCallButton.tsx    # Mobile call button
├── lib/
│   ├── supabase.ts            # Supabase client
│   ├── api.ts                 # API functions (RPC calls)
│   └── utils.ts               # Helper functions
└── types/
    └── index.ts               # TypeScript interfaces
```

## 🎯 Pages Created

1. **Homepage** (`/`) - All doctors with filters
2. **Doctor Pages** (`/dr-[slug]`) - Individual doctor profiles
3. **Locality Pages** (`/dermatologist-in-[locality]`) - Doctors by area
4. **Treatment Pages** (`/dermatologist-for-[treatment]-in-indore`) - Doctors by specialization

## 📊 Database RPC Functions

All data fetching uses Supabase RPC functions:

- `get_all_doctors()` - Get all doctors with reviews
- `get_doctor_by_slug(slug)` - Get specific doctor
- `get_doctors_by_locality(locality)` - Filter by area
- `get_doctors_by_treatment(tag)` - Filter by treatment
- `get_all_localities()` - Get locality list
- `get_all_treatments()` - Get treatment list

## 🎨 UI Features

✅ Mobile-first responsive design
✅ Premium medical dashboard style
✅ Soft gradients and clean cards
✅ Initial avatars (no images needed)
✅ Sticky call button on mobile
✅ Rating filters (All / 4+ / 4.5+)
✅ Google Maps integration
✅ Schema.org JSON-LD for SEO

## 🔍 SEO Optimization

Every page includes:
- ✅ Dynamic meta titles & descriptions
- ✅ Keyword optimization
- ✅ Open Graph tags
- ✅ Schema.org structured data (Doctor profiles)
- ✅ Semantic HTML structure
- ✅ Server-side rendering (Next.js App Router)

## 📱 Mobile Features

- Responsive grid layouts
- Touch-friendly buttons
- Sticky call button on doctor pages
- Optimized spacing for mobile
- Fast loading times

## 🚢 Deployment Options

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Other Platforms
- Build: `npm run build`
- Start: `npm start`
- Port: 3000

## 🧪 Test URLs

Once running:
- Homepage: `http://localhost:3000`
- Doctor: `http://localhost:3000/dr-rahul-sharma`
- Locality: `http://localhost:3000/dermatologist-in-vijay-nagar`
- Treatment: `http://localhost:3000/dermatologist-for-acne-in-indore`

## 📝 Adding More Data

To add doctors/reviews, use the Supabase dashboard or insert via SQL:

```sql
INSERT INTO doctors (name, slug, phone, address, locality, lat, lng, opening_hours)
VALUES (...);

INSERT INTO reviews (doctor_id, patient_name, rating, comment, tags)
VALUES (...);
```

## 🎯 SEO Target Keywords

✅ dermatologist indore
✅ best dermatologist in indore
✅ dermatologist in {locality}
✅ dermatologist for {treatment} in indore
✅ {doctor name} dermatologist

## 🔒 Environment Security

- Never commit `.env.local` to git
- `.gitignore` is already configured
- Use environment variables in production

## 📞 Support

For issues:
1. Check browser console for errors
2. Verify `.env.local` is correct
3. Ensure Supabase project is active
4. Check Network tab for API calls

---

**Ready to rank on Google! 🚀**
