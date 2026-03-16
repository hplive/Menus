'use client';

import { Star } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  restaurant: string;
  country: string;
  flag: string;
  initial: string;
  color: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      'Menufy completely transformed how our guests interact with our menu. The QR code setup took 10 minutes, and we never have to reprint cards again. Our international visitors love seeing the menu in their own language.',
    name: 'Ana Ferreira',
    restaurant: 'Tasca do Bairro',
    country: 'Portugal',
    flag: '🇵🇹',
    initial: 'A',
    color: '#f97316',
  },
  {
    quote:
      'We switched to Menufy three months ago and already saw a 30% increase in dessert orders — customers browse more when it looks this good on their phones. The analytics showed us exactly which items were being ignored.',
    name: 'Carlos Méndez',
    restaurant: 'La Taberna del Sur',
    country: 'Spain',
    flag: '🇪🇸',
    initial: 'C',
    color: '#ea580c',
  },
  {
    quote:
      'As a small café in Paris, I was worried it would be too complex. It was the opposite — I set everything up in an afternoon, customized the colors to match our brand, and our regular customers are already raving about it.',
    name: 'Marie Dubois',
    restaurant: 'Café Lumière',
    country: 'France',
    flag: '🇫🇷',
    initial: 'M',
    color: '#c2410c',
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <article
      className="flex flex-col bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Stars */}
      <StarRating />

      {/* Quote */}
      <blockquote className="mt-4 flex-1">
        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Author */}
      <footer className="mt-6 flex items-center gap-4">
        {/* Avatar */}
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-base font-bold text-white shadow-sm shrink-0"
          style={{ background: testimonial.color }}
          aria-hidden="true"
        >
          {testimonial.initial}
        </div>

        <div className="min-w-0">
          <p className="font-semibold text-gray-900 text-sm leading-tight">{testimonial.name}</p>
          <p className="text-gray-500 text-xs mt-0.5 flex items-center gap-1.5 truncate">
            <span>{testimonial.restaurant}</span>
            <span className="text-gray-300" aria-hidden="true">·</span>
            <span aria-label={testimonial.country}>
              {testimonial.flag}
            </span>
            <span>{testimonial.country}</span>
          </p>
        </div>
      </footer>
    </article>
  );
}

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-50 border border-brand-200 rounded-full">
            <span className="text-xs font-semibold text-brand-700 uppercase tracking-wider">
              Testimonials
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Loved by restaurant owners across Europe
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed">
            From cosy cafés in Paris to tascas in Lisbon — see what our customers say.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Aggregate social proof */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16">
          {[
            { value: '500+', label: 'Restaurants using Menufy' },
            { value: '4.9/5', label: 'Average rating' },
            { value: '6', label: 'Languages supported' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
