'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ClubTropicanaPage() {
  return (
    <div
      className="min-h-screen text-white"
      style={{
        backgroundColor: '#2E2A3E',
        backgroundImage: 'url(/squiggles-light.svg)',
      }}
    >
      <header className="w-full p-4 sticky top-0 z-20 bg-[#2E2A3E]/80 backdrop-blur-sm">
        <div className="container mx-auto flex justify-between items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold hover:underline text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Button
            variant="outline"
            className="bg-transparent border-white/80 hover:bg-white hover:text-[#2E2A3E] transition-colors"
          >
            Book a Brunch
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative md:order-2">
            <Image
              src="/club-tropicana-hero.jpg"
              alt="Woman enjoying Club Tropicana brunch"
              width={600}
              height={800}
              className="rounded-2xl shadow-2xl shadow-pink-500/20"
            />
          </div>

          <div className="md:order-1">
            <Image
              src="/club-tropicana-logo.png"
              alt="Club Tropicana Brunch Logo"
              width={200}
              height={200}
              className="mb-8"
            />
            <p className="text-xl md:text-2xl leading-relaxed text-white/90 max-w-lg">
              Join us for a brunch that's not just a meal, but a journey back to
              the liveliness of the '80s. Let loose, sing along, and make
              memories that will last long after the last sip.
            </p>
            <p className="font-bold text-lg mt-4 text-cyan-300">
              "Fun and sunshine – there's enough for everyone!"
            </p>
          </div>
        </div>

        <div className="mt-20 md:mt-28 grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-black/20 p-8 rounded-xl border border-white/10">
            <h3 className="text-4xl font-bold text-white">
              €20 <span className="text-lg font-normal text-white/70">p/p</span>
            </h3>
            <ul className="mt-6 space-y-4 text-white/80">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span>Enjoy 90 minutes of non-stop mimosas and prosecco.</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-cyan-400 mt-1 flex-shrink-0" />
                <span>
                  Sip on the classic combination of prosecco and fresh orange
                  juice, and let the good times flow.
                </span>
              </li>
            </ul>
          </div>
          <div className="bg-black/20 p-8 rounded-xl border border-pink-500/50 ring-2 ring-pink-500/50">
            <h3 className="text-4xl font-bold text-white">
              €30 <span className="text-lg font-normal text-white/70">p/p</span>
            </h3>
            <ul className="mt-6 space-y-4 text-white/80">
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-pink-400 mt-1 flex-shrink-0" />
                <span>
                  <span className="font-semibold text-white">
                    Upgrade package
                  </span>{' '}
                  for €30 per person.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-pink-400 mt-1 flex-shrink-0" />
                <span>
                  Dive into{' '}
                  <span className="font-semibold text-white">unlimited</span>{' '}
                  mimosas and prosecco.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="h-5 w-5 text-pink-400 mt-1 flex-shrink-0" />
                <span>
                  Indulge in a{' '}
                  <span className="font-semibold text-white">
                    bottomless watermelon cocktail
                  </span>{' '}
                  named after a famous '80s love song.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
