'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: '/gallery/customer-cocktail-toast.jpg',
    caption: 'Neon Toast Moment',
    query: 'customer holding cocktail celebrating',
  },
  {
    src: '/gallery/customer-dining-scene.jpg',
    caption: 'Plate Full o\' Sunshine',
    query: 'customer dining with cocktails',
  },
  {
    src: '/gallery/waiter-serving-drinks.jpg',
    caption: 'Service with Groove',
    query: 'waiter carrying drinks',
  },
  {
    src: '/gallery/double-smash-burger.jpg',
    caption: 'Smash-Hit Burger',
    query: 'double smash burger',
  },
  {
    src: '/gallery/customers-cheering.jpg',
    caption: 'Cheers in Technicolor',
    query: 'customers cheering cocktails',
  },
  {
    src: '/gallery/customer-at-jukebox.jpg',
    caption: 'Pickin\' 80s Hits',
    query: 'customer eating at jukebox',
  },
  {
    src: '/gallery/avocado-toast-egg.jpg',
    caption: 'Avo-Disco Smash',
    query: 'avocado toast with egg',
  },
  {
    src: '/gallery/three-milkshakes.jpg',
    caption: 'Shake, Rattle, Roll',
    query: 'three milkshakes',
  },
  {
    src: '/gallery/three-cocktails-bar.jpg',
    caption: 'Neon Elixirs Trio',
    query: 'three cocktails on bar',
  },
  {
    src: '/gallery/bartender-making-cocktail.jpg',
    caption: 'Mix-Master Moment',
    query: 'bartender making cocktail',
  },
  {
    src: '/gallery/happy-customer-dining.jpg',
    caption: 'Brunch-Time Bliss',
    query: 'happy customer dining',
  },
];

const PolaroidImage = ({
  src,
  caption,
  rotation,
}: {
  src: string;
  caption: string;
  rotation: number;
}) => {
  return (
    <motion.div
      className="w-full max-w-[280px] mx-auto group cursor-pointer"
      style={{ rotate: `${rotation}deg` }}
      whileHover={{ 
        y: -8,
        rotate: rotation + (rotation > 0 ? 2 : -2),
        scale: 1.05,
        zIndex: 10,
        transition: { type: 'spring', stiffness: 300 }
      }}
      whileTap={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div 
        className="bg-white shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
        style={{
          filter: 'drop-shadow(0 8px 16px rgba(0, 0, 0, 0.25))',
          background: `
            linear-gradient(135deg, #fefefe 0%, #f5f5f5 100%),
            radial-gradient(circle at 50% 50%, rgba(0,0,0,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '100%, 3px 3px',
          border: '1px solid rgba(0,0,0,0.08)'
        }}
      >
        {/* Photo area - classic 1:1 ratio */}
        <div className="p-4 pb-0">
          <div className="relative w-full aspect-square bg-gray-50">
            <Image
              src={src || '/placeholder.svg'}
              alt={caption}
              fill
              className="object-cover"
              style={{
                filter: 'sepia(5%) saturate(110%) contrast(102%)'
              }}
            />
          </div>
        </div>
        
        {/* Caption area - thick bottom border (25% of total height) */}
        <div className="px-4 py-6 min-h-[70px] flex items-center justify-center">
          <p className="text-center text-gray-800 font-marker text-xl font-bold leading-tight group-hover:text-cyan-600 group-hover:underline group-hover:scale-110 transition-all duration-300 transform">
            {caption}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default function TheVibePage() {
  const rotations = [-3, 2, -1, 4, -2, 3, -4, 1, 2, -3, 3, -1];

  return (
    <div className="bg-[#F5F3E9] min-h-screen text-[#1E1E1E]">
      <header className="w-full p-4 sticky top-0 z-20 bg-[#F5F3E9]/80 backdrop-blur-sm">
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold hover:underline text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="text-center mb-12 md:mb-20">
          <h1 className="text-5xl md:text-7xl font-headline tracking-wider">
            The Vibe
          </h1>
          <p className="mt-4 text-lg text-black/60 max-w-2xl mx-auto">
            A glimpse into the moments that make us. Good food, good drinks, and
            the great people who join us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-24 gap-x-12">
          {galleryImages.map((image, index) => (
            <PolaroidImage
              key={image.src}
              src={image.src}
              caption={image.caption}
              rotation={rotations[index % rotations.length]}
            />
          ))}
        </div>
      </main>
      <footer className="w-full p-8 mt-16 text-center text-xs text-black/50">
        <p>Follow us on Instagram for more vibes @wordofmouth.mt</p>
      </footer>
    </div>
  );
}
