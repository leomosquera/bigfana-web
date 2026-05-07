"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const images = [
  "/hero-bg-1.jpg",
  "/hero-bg-4.jpg",
  "/hero-bg-3.jpg",
  "/hero-bg-5.jpg",
  "/hero-bg-2.jpg",
];

export default function HeroBackground() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
        key={images[index]}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
            backgroundImage: `url(${images[index]})`,
        }}
        initial={{
            opacity: 0,
            scale: 1.08,
        }}
        animate={{
            opacity: 1,
            scale: 1,
        }}
        exit={{
            opacity: 0,
            scale: 1.03,
        }}
        transition={{
            duration: 1.8,
            ease: [0.22, 1, 0.36, 1],
        }}
        />
    </AnimatePresence>

      {/* Overlay oscuro */}


      {/* Glow rojo BigFana */}


    </div>
  );
}