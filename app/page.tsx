'use client';

import { useState, useEffect } from 'react';
import { getAllDoctors, getAllLocalities, getAllTreatments } from '@/lib/api';
import { Doctor, Locality, Treatment } from '@/types';
import DoctorCard from '@/components/DoctorCard';
import Link from 'next/link';
import { Search, Heart, Sparkles, Award, Users, Star, CheckCircle, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';

export default function HomePage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [doctorsData, localitiesData, treatmentsData] = await Promise.all([
          getAllDoctors(),
          getAllLocalities(),
          getAllTreatments(),
        ]);
        setDoctors(doctorsData);
        setLocalities(localitiesData);
        setTreatments(treatmentsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const topDoctors = doctors.slice(0, 10);
  const topTreatments = treatments.slice(0, 6);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Loading...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 pt-12 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-medium">
                <Heart size={16} fill="currentColor" />
                Health Comes First
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Healthcare Solution For A Better Life
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Find the best dermatologists in Indore with verified reviews and ratings. Get expert care for all your skin and hair concerns.
              </p>

              <div className="flex items-center gap-4 pt-4">
                <Link 
                  href="/doctors"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl"
                >
                  Explore Doctors
                </Link>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                    <Users className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{doctors.length}+</div>
                    <div className="text-sm text-gray-600">Doctors</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Doctor Images */}
            <div className="relative">
              <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-xl px-6 py-3 z-10">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400" size={20} fill="currentColor" />
                  <span className="font-bold text-gray-900">4.8+ Rating</span>
                </div>
              </div>
              
              <div className="absolute bottom-10 left-0 bg-white rounded-2xl shadow-xl px-6 py-3 z-10">
                <div className="text-sm text-gray-600">Happy Patients</div>
                <div className="text-2xl font-bold text-gray-900">10,000+</div>
              </div>

              <div className="relative grid grid-cols-2 gap-4 mt-8">
                <div className="space-y-4">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-2xl">
                    <Users className="text-white" size={80} strokeWidth={1.5} />
                  </div>
                </div>
                <div className="space-y-4 mt-12">
                  <div className="w-56 h-56 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center shadow-2xl">
                    <Award className="text-white" size={100} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-blue-600 font-semibold mb-2">Our Services</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              High Quality Services for You
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Expert dermatological care with verified reviews and ratings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Heart, title: 'Skin Care', desc: 'Comprehensive dermatology treatments', color: 'from-green-400 to-green-500' },
              { icon: Sparkles, title: 'Hair Treatment', desc: 'Advanced hair restoration solutions', color: 'from-blue-400 to-blue-500' },
              { icon: Search, title: 'Diagnostics', desc: 'State-of-the-art skin analysis', color: 'from-rose-400 to-rose-500' },
              { icon: Star, title: 'Cosmetic', desc: 'Premium aesthetic procedures', color: 'from-purple-400 to-purple-500' },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all group text-center border border-gray-100">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <service.icon className="text-white" size={28} strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">
                  {service.desc}
                </p>
                <button className="text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Doctor Image */}
            <div className="relative">
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl -z-10"></div>
              <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto shadow-2xl">
                <Award className="text-white" size={120} strokeWidth={1.5} />
              </div>
              <div className="absolute top-8 right-8 bg-white rounded-2xl shadow-xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="font-semibold">Verified Doctors</span>
                </div>
                <div className="text-sm text-gray-600">{doctors.length}+ Professionals</div>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <div className="text-blue-600 font-semibold">About Us</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Find The Right Doctor Right At Your Fingertips
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Browse through hundreds of verified dermatologists in Indore. Read authentic patient reviews, compare ratings, and book appointments with the best skin specialists in your area.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4">
                <div>
                  <div className="text-blue-600 text-sm font-semibold mb-1">Positive Feedback</div>
                  <div className="text-3xl font-bold text-gray-900">90%</div>
                  <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
                    <div className="w-11/12 bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full"></div>
                  </div>
                </div>
                <div>
                  <div className="text-blue-600 text-sm font-semibold mb-1">Experience Doctors</div>
                  <div className="text-3xl font-bold text-gray-900">{doctors.length}+</div>
                  <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
                    <div className="w-10/12 bg-gradient-to-r from-orange-400 to-orange-500 h-2 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Doctors Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-blue-600 font-semibold mb-2">Expert Dermatologists</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top 10 Dermatologist Doctor of Indore
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Highly rated dermatologists with verified credentials and patient reviews
            </p>
          </div>

          <div className="max-w-5xl mx-auto space-y-4 mb-8">
            {topDoctors.map((doctor, index) => {
              const gradients = [
                'from-blue-500 to-blue-600',
                'from-purple-500 to-purple-600',
                'from-green-500 to-green-600',
                'from-orange-500 to-orange-600',
                'from-pink-500 to-pink-600',
              ];
              const gradientClass = gradients[index % gradients.length];
              const initials = doctor.name.split(' ').map(n => n[0]).join('').slice(0, 2);
              const topTags = doctor.tags.slice(0, 3);

              return (
                <div 
                  key={doctor.id} 
                  className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-100 overflow-hidden group"
                >
                  <div className="flex items-center gap-4 p-4">
                    {/* Avatar */}
                    <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center flex-shrink-0 shadow-md`}>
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

          <div className="text-center">
            <Link 
              href="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all"
            >
              View All Doctors
              <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - FAQs */}
            <div className="space-y-6">
              <div className="text-blue-600 font-semibold">#Reviews</div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Our Platform Reviews
              </h2>
              <p className="text-gray-600">
                Here is what our patients say about our platform
              </p>

              <div className="space-y-4">
                {[
                  'How do I find the best dermatologist?',
                  'What are the signs and symptoms of skin diseases?',
                  'What can we do for you with online consultation?',
                  'Is any clinic serving emergency care services?',
                ].map((question, index) => (
                  <details key={index} className="bg-gray-50 rounded-xl p-4 group">
                    <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900">
                      {question}
                      <ChevronRight className="group-open:rotate-90 transition-transform" size={20} />
                    </summary>
                    <p className="mt-3 text-gray-600 text-sm">
                      You can browse through our verified list of dermatologists, check their ratings, read patient reviews, and book appointments directly.
                    </p>
                  </details>
                ))}
              </div>
            </div>

            {/* Right - Stats Card */}
            <div className="relative">
              <div className="relative w-80 h-96 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 ml-auto shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-white space-y-6">
                  <Star className="text-yellow-300" size={80} fill="currentColor" strokeWidth={1} />
                  <div className="text-center">
                    <div className="text-5xl font-bold mb-2">4.8+</div>
                    <div className="text-lg opacity-90">Average Rating</div>
                  </div>
                  <div className="w-full h-px bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-4xl font-bold mb-2">{doctors.length}+</div>
                    <div className="text-lg opacity-90">Verified Doctors</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Treatments Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-blue-600 font-semibold mb-2">Treatments</div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Treatments in Indore
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {topTreatments.map((treatment) => (
              <Link
                key={treatment.slug}
                href={`/dermatologist-for-${treatment.slug}-in-indore`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-blue-600 text-gray-700 hover:text-white rounded-full border border-gray-200 hover:border-blue-600 transition-all shadow-sm hover:shadow-md font-medium"
              >
                {treatment.name}
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/doctors" className="text-blue-600 hover:text-blue-700 font-semibold">
              Explore All Treatments →
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-sm text-blue-200 mb-2">Stay Updated</div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get Updates on Top Dermatologists and Treatments
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-8">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}