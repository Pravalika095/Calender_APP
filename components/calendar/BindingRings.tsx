'use client';

import { motion } from 'framer-motion';

export function BindingRings() {
  const rings = Array.from({ length: 5 });

  return (
    <div className="absolute -top-3 left-0 right-0 flex justify-center gap-8 md:gap-12 z-10 pointer-events-none">
      {rings.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.1, duration: 0.3 }}
          className="relative"
        >
          {/* Ring */}
          <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border-4 border-calendar-ring bg-gradient-to-b from-gray-300 to-gray-400 dark:from-gray-600 dark:to-gray-700 shadow-md" />
          
          {/* Inner shadow for depth */}
          <div className="absolute inset-1 rounded-full bg-gradient-to-b from-white/40 to-transparent dark:from-white/20" />
          
          {/* Highlight */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-1 rounded-full bg-white/60 dark:bg-white/30" />
        </motion.div>
      ))}
    </div>
  );
}
