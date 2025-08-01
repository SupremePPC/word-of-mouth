'use client';

import Link from 'next/link';
import { ArrowLeft, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';

export default function ContactPage() {
  const address = 'Tower Road, Sliema SLM 1604';
  const phoneNumber = '+356 2133 7177';
  const email = 'info@wordofmouth.mt';
  const openingHours = 'Open Daily: 9am - 4pm';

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
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-headline tracking-wider">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Have a question, a suggestion, or just want to say hi? We’d love to
            hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            className="bg-black/20 p-8 rounded-xl border border-white/10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-2xl font-semibold mb-6 text-cyan-300">
              Contact Details
            </h2>
            <div className="space-y-4 text-white/80">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 text-cyan-400 flex-shrink-0" />
                <span>{address}</span>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 mt-1 text-cyan-400 flex-shrink-0" />
                <a href={`tel:${phoneNumber}`} className="hover:underline">
                  {phoneNumber}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 mt-1 text-cyan-400 flex-shrink-0" />
                <a href={`mailto:${email}`} className="hover:underline">
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 mt-1 text-cyan-400 flex-shrink-0" />
                <span>{openingHours}</span>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-8">
              <h3 className="text-xl font-semibold mb-4 text-cyan-300">
                Send us a message
              </h3>
              <form className="space-y-4">
                <Input
                  type="text"
                  placeholder="Your Name"
                  className="bg-white/5 border-white/20 focus:ring-cyan-400"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  className="bg-white/5 border-white/20 focus:ring-cyan-400"
                />
                <Textarea
                  placeholder="Your Message"
                  className="bg-white/5 border-white/20 focus:ring-cyan-400"
                  rows={5}
                />
                <Button
                  type="submit"
                  className="w-full bg-cyan-400 hover:bg-cyan-500 text-[#1E1E1E] font-bold"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </motion.div>

          <motion.div
            className="rounded-xl overflow-hidden border border-white/10 h-[400px] lg:h-auto"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4417.793720710548!2d14.501605776788777!3d35.915142772512844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x130e45f564ef62f9%3A0xb3f79b4b79395ca7!2sWOM%20-%20Word%20of%20Mouth!5e1!3m2!1sen!2smt!4v1754061975487!5m2!1sen!2smt"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
