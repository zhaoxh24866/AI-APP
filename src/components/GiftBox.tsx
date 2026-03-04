import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

const MESSAGES = [
  "天天开心! 😄",
  "心想事成! 🌟",
  "暴富暴瘦! 💰",
  "永远18岁! 🎂",
  "平安喜乐! ❤️",
  "好运连连! 🍀"
];

const COLORS = ['bg-red-400', 'bg-blue-400', 'bg-green-400', 'bg-purple-400', 'bg-yellow-400', 'bg-pink-400'];

export default function GiftBox({ index }: { index: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const message = MESSAGES[index % MESSAGES.length];
  const color = COLORS[index % COLORS.length];

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7, x: 0.2 + (index * 0.15) } // Approximate position
      });
    } else {
      setIsOpen(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.5 }}
            animate={{ opacity: 1, y: -40, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.5 }}
            className="absolute z-20 whitespace-nowrap bg-white px-3 py-2 rounded-xl shadow-xl border-2 border-stone-100 font-bold text-stone-700"
          >
            {message}
            <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-stone-100 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={`w-12 h-12 sm:w-16 sm:h-16 ${color} rounded-xl shadow-lg flex items-center justify-center text-white relative overflow-hidden group border-b-4 border-black/10`}
      >
        {!isOpen ? (
          <>
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Gift className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={2.5} />
          </>
        ) : (
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }}
            className="text-xl sm:text-2xl"
          >
            ✨
          </motion.div>
        )}
      </motion.button>
    </div>
  );
}
