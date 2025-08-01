'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export function MainContent() {
  return (
    <motion.main
      className="flex flex-col items-center justify-center gap-8 md:gap-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <Image
          src="/word-of-mouth-logo.png"
          alt="Word of Mouth Logo"
          width={192}
          height={96}
        />
      </motion.div>
      <motion.nav variants={itemVariants}>
        <ul className="flex flex-col items-center gap-4 text-center md:flex-row md:gap-8 text-sm font-headline tracking-widest">
          <li>
            <Link href="/menu" className="hover:opacity-75 transition-opacity">
              MENU
            </Link>
          </li>
          <li>
            <Link
              href="/the-vibe"
              className="hover:opacity-75 transition-opacity"
            >
              THE VIBE
            </Link>
          </li>
          <li>
            <Link
              href="/club-tropicana"
              className="hover:opacity-75 transition-opacity"
            >
              CLUB TROPICANA
            </Link>
          </li>
          <li>
            <Link
              href="/work-with-us"
              className="hover:opacity-75 transition-opacity"
            >
              WORK WITH US
            </Link>
          </li>
        </ul>
      </motion.nav>
    </motion.main>
  );
}
