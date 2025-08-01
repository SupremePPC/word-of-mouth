'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { menu, type MenuItem } from '@/lib/menu';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';

const MenuItemRow = ({ item }: { item: MenuItem }) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start py-6 border-b border-black/10 last:border-b-0">
      <div className="flex-grow">
        <h3 className="font-bold text-lg text-[#1E1E1E]">
          {item.name}{' '}
          {item.tags?.map((tag) => (
            <span key={tag} className="text-gray-500 font-normal text-base">
              {tag}
            </span>
          ))}
        </h3>
        {item.description && (
          <p className="text-gray-600 text-sm mt-1 max-w-md">
            {item.description}
          </p>
        )}
        <p className="text-[#1E1E1E] font-semibold mt-4">€{item.price}</p>
      </div>
      <div className="w-full md:w-40 flex-shrink-0 relative aspect-video md:aspect-square">
        {item.image ? (
          <Image
            src={item.image || '/placeholder.svg'}
            alt={item.name}
            fill
            className="rounded-lg object-cover shadow-md"
          />
        ) : (
          <div className="w-full h-full rounded-lg bg-black/5 flex items-center justify-center p-6">
            <Image
              src="/word-of-mouth-logo.png"
              alt="Word of Mouth logo"
              width={80}
              height={40}
              className="opacity-40"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState(menu[0].title);

  const mostOrderedItems = menu.flatMap((section) =>
    section.items.filter((item) => item.mostOrdered)
  );
  const activeSection = menu.find((section) => section.title === activeTab);

  return (
    <div className="bg-[#F5F3E9] min-h-screen text-[#1E1E1E]">
      <header className="w-full p-4 bg-[#F5F3E9]/80 backdrop-blur-sm sticky top-0 z-20 border-b border-black/10">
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

      <nav className="w-full bg-[#F5F3E9] sticky top-[65px] z-10 border-b border-black/10">
        <div className="container mx-auto flex items-center gap-2 overflow-x-auto p-2">
          {menu.map((section) => (
            <button
              key={section.title}
              onClick={() => setActiveTab(section.title)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors whitespace-nowrap',
                activeTab === section.title
                  ? 'bg-[#1E1E1E] text-[#F5F3E9]'
                  : 'bg-transparent text-[#1E1E1E] hover:bg-black/5'
              )}
            >
              <section.icon className="h-4 w-4" />
              {section.title}
            </button>
          ))}
        </div>
      </nav>

      <main className="container mx-auto p-4 md:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {mostOrderedItems.length > 0 && activeTab === menu[0].title && (
              <section className="mb-16">
                <h2 className="text-3xl font-headline mb-4">Most ordered</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
                  {mostOrderedItems.map((item) => (
                    <MenuItemRow key={item.name} item={item} />
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-3xl font-headline mb-4">
                {activeSection?.title}
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
                {activeSection?.items.map((item) => (
                  <MenuItemRow key={item.name} item={item} />
                ))}
              </div>
            </section>
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="w-full p-8 text-center text-xs text-black/50">
        <p>
          All items may contain allergens. Please inform your server of any
          allergies.
        </p>
      </footer>
    </div>
  );
}
