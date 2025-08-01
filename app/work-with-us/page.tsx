'use client';

import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const jobs = [
  {
    title: 'Chef de Partie',
    type: 'Full Time',
    location: 'Sliema',
    description:
      'As a Chef de Partie, you will be a vital part of our kitchen brigade, responsible for running a specific section of the kitchen. We are looking for a passionate and dedicated individual with a flair for creating exceptional dishes that align with our culinary vision.',
    responsibilities: [
      'Preparing, cooking, and presenting high-quality dishes within your specialty section.',
      'Managing and training any demi-chef de parties or commis working with you.',
      'Assisting the Sous Chef and Head Chef in creating menu items, recipes, and developing dishes.',
      'Monitoring portion and waste control to maintain profit margins.',
      'Ensuring high standards of food hygiene and health & safety are maintained at all times.',
    ],
    requirements: [
      'Proven experience as a Chef de Partie.',
      'Excellent culinary and food presentation skills.',
      'A deep understanding of cooking methods, ingredients, equipment, and procedures.',
      'Ability to work under pressure in a fast-paced environment.',
      'A creative approach to food and a passion for the industry.',
    ],
  },
  {
    title: 'Cleaner',
    type: 'Full Time',
    location: 'Sliema',
    description:
      'We are seeking a reliable and meticulous Cleaner to maintain the cleanliness and hygiene of our restaurant. The ideal candidate will be hardworking, attentive to detail, and take pride in creating a welcoming and sanitary environment for our guests and staff.',
    responsibilities: [
      'Performing a variety of cleaning activities such as sweeping, mopping, dusting, and polishing.',
      'Ensuring all areas, including dining spaces, kitchen surfaces, and restrooms, are clean and tidy.',
      'Adhering to health and safety standards.',
      'Managing cleaning supplies and reporting any needs for replenishment.',
      'Undertaking heavy cleaning tasks and special projects as required.',
    ],
    requirements: [
      'Proven experience as a cleaner or in a similar role.',
      'Knowledge of cleaning chemicals and supplies.',
      'Ability to work independently and with minimal supervision.',
      'Strong attention to detail and a commitment to high standards.',
      'Good physical condition and stamina.',
    ],
  },
];

export default function WorkWithUsPage() {
  return (
    <div className="bg-[#1E1E1E] text-[#F5F3E9] min-h-screen">

      <header className="w-full p-4 sticky top-0 z-20 bg-[#1E1E1E]/80 backdrop-blur-sm">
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
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-headline tracking-wider">
            Join Our Team
          </h1>
          <p className="mt-4 text-lg text-white/70">
            We're always looking for passionate, creative, and dedicated
            individuals to be part of the Word of Mouth family. Explore our open
            positions below.
          </p>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto mt-12 bg-black/20 p-2 rounded-xl border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {jobs.map((job, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b-white/10"
              >
                <AccordionTrigger className="text-left hover:no-underline p-6">
                  <div className="w-full flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    <h3 className="text-xl font-semibold text-cyan-300 flex-1">
                      {job.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-white/60">
                      <Clock className="h-4 w-4" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-white/60">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                  </div>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 text-cyan-300" />
                </AccordionTrigger>
                <AccordionContent className="p-6 pt-0">
                  <p className="text-white/80 mb-6">{job.description}</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2 text-white">
                        Responsibilities
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-white/70 text-sm">
                        {job.responsibilities.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 text-white">
                        Requirements
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-white/70 text-sm">
                        {job.requirements.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Button
            size="lg"
            className="bg-cyan-400 hover:bg-cyan-500 text-[#1E1E1E] font-bold px-10 py-6 text-base"
          >
            Apply Now
          </Button>
          <p className="text-xs mt-3 text-white/50">
            Don't see a role for you? Send your CV to careers@wordofmouth.mt
          </p>
        </motion.div>
      </main>
    </div>
  );
}
