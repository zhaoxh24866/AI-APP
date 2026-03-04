import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const COLORS = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF9F43', '#54A0FF', '#5F27CD'];

const Balloon = ({ delay, x, color, speed }: { delay: number; x: number; color: string; speed: number }) => (
  <motion.div
    initial={{ y: '120vh', x: `${x}vw`, opacity: 0.8 }}
    animate={{ y: '-20vh' }}
    transition={{ 
      duration: speed, 
      delay: delay, 
      repeat: Infinity, 
      ease: "linear" 
    }}
    className="absolute bottom-0 w-16 h-20 rounded-full"
    style={{ backgroundColor: color }}
  >
    <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0.5 h-12 bg-white/50" />
    <div className="absolute top-3 right-3 w-3 h-6 bg-white/30 rounded-full rotate-[-45deg]" />
  </motion.div>
);

export default function Balloons() {
  const [balloons, setBalloons] = useState<any[]>([]);

  useEffect(() => {
    // Generate random balloons
    const newBalloons = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 5,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      speed: 10 + Math.random() * 10 // 10-20s duration
    }));
    setBalloons(newBalloons);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {balloons.map((b) => (
        <Balloon key={b.id} {...b} />
      ))}
    </div>
  );
}
