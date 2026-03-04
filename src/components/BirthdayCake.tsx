import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

export default function BirthdayCake({ onBlow }: { onBlow: () => void }) {
  const [candlesBlown, setCandlesBlown] = useState(false);

  const handleBlow = () => {
    setCandlesBlown(!candlesBlown);
    if (!candlesBlown) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FF6B6B', '#FFFFFF']
      });
      onBlow();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center mt-12 cursor-pointer group" onClick={handleBlow}>
      {/* Candles */}
      <div className="flex gap-4 mb-[-5px] z-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="relative flex flex-col items-center">
            {/* Flame */}
            <AnimatePresence>
              {!candlesBlown && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    scale: [1, 1.1, 1],
                    rotate: [-2, 2, -2],
                    opacity: [0.8, 1, 0.8],
                  }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.2,
                  }}
                  className="w-4 h-6 bg-orange-400 rounded-full blur-[1px] shadow-[0_0_10px_#ff9900]"
                >
                  <div className="absolute inset-1 bg-yellow-200 rounded-full blur-[1px]" />
                </motion.div>
              )}
            </AnimatePresence>
            {/* Wick */}
            <div className="w-1 h-3 bg-gray-800/50" />
            {/* Candle Body */}
            <div className="w-4 h-12 bg-gradient-to-b from-red-100 to-red-200 rounded-sm border border-red-200/50" />
          </div>
        ))}
      </div>

      {/* Cake Top */}
      <div className="w-32 h-12 sm:w-48 sm:h-16 bg-[#FFF8E7] rounded-t-2xl relative border-b-4 border-[#F5E6D3] shadow-inner">
        {/* Frosting Drips */}
        <div className="absolute -bottom-2 left-0 w-full flex">
           {[...Array(6)].map((_, i) => (
             <div key={i} className="flex-1 h-4 sm:h-6 bg-[#FFF8E7] rounded-b-full mx-[1px]" />
           ))}
        </div>
      </div>

      {/* Cake Base */}
      <div className="w-32 h-16 sm:w-48 sm:h-24 bg-gradient-to-b from-[#FFD93D] to-[#FFC107] rounded-b-xl shadow-xl relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-white/10" />
        <span className="font-serif text-[#8B4513] opacity-20 text-2xl sm:text-4xl font-bold tracking-widest">
          HAPPY
        </span>
      </div>

      {/* Plate */}
      <div className="w-48 h-3 sm:w-64 sm:h-4 bg-white rounded-full mt-2 shadow-lg border border-gray-100" />
      
      <motion.p 
        key={candlesBlown ? 'blown' : 'lit'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 sm:mt-8 text-stone-500 font-serif italic text-sm sm:text-base"
      >
        {candlesBlown ? "点击重新点燃蜡烛" : "点击吹灭蜡烛许愿"}
      </motion.p>
    </div>
  );
}
