'use client';

import type React from 'react';
import Link from 'next/link';
import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export function Footer() {
  return (
    <motion.footer
      className="w-full p-4 bg-black/10 text-xs"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <p className="font-medium">
            &copy; {new Date().getFullYear()} Word of Mouth. All Rights
            Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link href="/terms-and-conditions" className="hover:underline">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact Us
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="https://www.facebook.com/wordofmouth.mt/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:opacity-75 transition-opacity"
          >
            <FacebookIcon className="h-5 w-5" />
          </Link>
          <Link
            href="https://www.instagram.com/wordofmouth.mt/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:opacity-75 transition-opacity"
          >
            <Instagram className="h-5 w-5" />
          </Link>
          <Link
            href="https://www.tripadvisor.com/Restaurant_Review-g190327-d26310954-Reviews-WOM_Word_Of_Mouth-Sliema_Island_of_Malta.html"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-sm hover:opacity-75 transition-opacity"
          >
            Tripadvisor
          </Link>
        </div>
      </div>
    </motion.footer>
  );
}
