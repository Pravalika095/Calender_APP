'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { SEASONAL_IMAGES } from '@/lib/calendar-types';

interface HeroImageProps {
  month: number;
}

export function HeroImage({ month }: HeroImageProps) {
  const image = SEASONAL_IMAGES[month];

  return (
    <div className="relative w-full h-48 md:h-full md:min-h-[400px] overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={month}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <Image
            src={image.url}
            alt={image.alt}
            fill
            className="object-cover"
            priority
            crossOrigin="anonymous"
          />
          <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-transparent via-transparent to-calendar-paper/80" />
        </motion.div>
      </AnimatePresence>
      
      {/* Subtle overlay texture */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiPjwvcmVjdD4KPC9zdmc+')] opacity-50" />
    </div>
  );
}
