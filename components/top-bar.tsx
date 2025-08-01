'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export function TopBar() {
  const address = 'Tower Road, Sliema SLM 1604';
  const googleMapsUrl = 'https://maps.app.goo.gl/Qycijg5eN8M4PaPZA';

  return (
    <motion.header
      className="w-full p-3 bg-black/10 text-xs font-medium"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-center">
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:underline"
        >
          <MapPin className="h-4 w-4" />
          <span>{address}</span>
        </a>
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:underline">
            Reserve a Table
          </Link>
          <Link
            href="https://wolt.com/en/mlt/malta/restaurant/wom-word-of-mouth?srsltid=AfmBOooqJwgeXAvTAjda_ZXljP_fqYlJSyawaqKQafIhtaqex6nAVecG"
            className="bg-[#1E1E1E] text-[#F5F3E9] px-3 py-1.5 rounded-full hover:opacity-90 transition-opacity"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order Online
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
