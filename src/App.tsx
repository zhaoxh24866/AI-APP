/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BirthdayCake from './components/BirthdayCake';
import Balloons from './components/Balloons';
import GiftBox from './components/GiftBox';
import { Sparkles, Heart, Music, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [showWishInput, setShowWishInput] = useState(false);
  const [wish, setWish] = useState('');
  const [wishes, setWishes] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (wish.trim()) {
      setWishes([...wishes, wish]);
      setWish('');
      setShowWishInput(false);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  };

  const toggleMusic = () => {
    setIsPlaying(!isPlaying);
    // In a real app, we would play audio here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-purple-100 to-pink-100 text-stone-800 font-sans overflow-hidden relative selection:bg-pink-200">
      
      <Balloons />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-50"
            initial={{ 
              x: Math.random() * 100 + "vw", 
              y: Math.random() * 100 + "vh" 
            }}
            animate={{ 
              y: [null, Math.random() * -100],
              opacity: [0.5, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <main className="relative z-10 w-full h-screen flex flex-col items-center justify-between px-4 py-4 sm:py-8 overflow-hidden">
        
        {/* Top Bar */}
        <div className="w-full flex justify-between items-center mb-2 sm:mb-8">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleMusic}
            className={`p-2 sm:p-3 rounded-full ${isPlaying ? 'bg-pink-500 text-white' : 'bg-white text-stone-400'} shadow-sm transition-colors`}
          >
            <Music className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
          <div className="px-3 py-1 sm:px-4 sm:py-1.5 bg-white/50 backdrop-blur-md rounded-full text-[10px] sm:text-xs font-bold tracking-widest text-purple-600 uppercase shadow-sm border border-white/50">
            Party Time!
          </div>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => confetti()}
            className="p-2 sm:p-3 rounded-full bg-white text-yellow-500 shadow-sm"
          >
            <PartyPopper className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.button>
        </div>

        {/* Main Title */}
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="text-center relative flex-shrink-0"
        >
          <motion.div 
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block"
          >
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 drop-shadow-sm tracking-tight leading-tight">
              HAPPY
            </h1>
          </motion.div>
          <motion.div 
            animate={{ rotate: [0, -3, 3, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.2 }}
            className="inline-block block"
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 drop-shadow-sm tracking-tight mt-[-5px] sm:mt-[-10px] leading-tight">
              BIRTHDAY
            </h1>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-2 sm:mt-4 inline-block px-4 py-1 sm:px-6 sm:py-2 rounded-full backdrop-blur-sm bg-white/80 border border-white/50 shadow-sm"
          >
            <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 text-transparent bg-clip-text tracking-widest">
              生日快乐
            </span>
          </motion.div>
        </motion.div>

        {/* Cake Section */}
        <div className="flex-1 flex flex-col items-center justify-center w-full relative min-h-[150px] sm:min-h-[200px]">
          <div className="absolute inset-0 bg-gradient-to-t from-white/40 to-transparent rounded-full blur-3xl transform scale-75 -z-10" />
          <BirthdayCake onBlow={() => setShowWishInput(true)} />
        </div>

        {/* Gifts Grid */}
        <div className="w-full grid grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-8 place-items-center max-w-md">
          {[0, 1, 2, 3].map((i) => (
            <GiftBox key={i} index={i} />
          ))}
        </div>

        {/* Wish Input Area */}
        <AnimatePresence mode="wait">
          {showWishInput && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-6"
            >
              <motion.div 
                className="bg-white w-full max-w-sm p-6 rounded-3xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-center mb-4 text-stone-800">Make a Wish! ✨</h3>
                <form onSubmit={handleWishSubmit}>
                  <input
                    type="text"
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="许个愿吧..."
                    className="w-full px-4 py-3 bg-stone-50 rounded-xl border-2 border-stone-100 focus:border-purple-300 focus:outline-none text-center text-lg mb-4"
                    autoFocus
                  />
                  <button 
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl font-bold shadow-lg transform active:scale-95 transition-transform"
                  >
                    Send Wish 🚀
                  </button>
                </form>
                <button 
                  onClick={() => setShowWishInput(false)}
                  className="w-full mt-3 text-sm text-stone-400 font-medium hover:text-stone-600"
                >
                  Maybe later
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wishes Display */}
        {wishes.length > 0 && (
          <div className="w-full mt-4 flex flex-wrap justify-center gap-2">
            {wishes.map((w, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white/80 backdrop-blur px-4 py-2 rounded-full text-sm font-bold text-purple-600 shadow-sm border border-purple-100"
              >
                ✨ {w}
              </motion.div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}


