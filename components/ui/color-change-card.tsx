'use client';

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface CardProps {
  heading: string;
  description: string;
  imgSrc: string;
}

export const ColorChangeCard = ({ heading, description, imgSrc }: CardProps) => {
  return (
    <motion.div
      transition={{ staggerChildren: 0.035 }}
      whileHover="hover"
      className="group relative aspect-square md:aspect-4/3 w-full cursor-pointer overflow-hidden bg-slate-300 rounded-lg"
    >
      <div
        className="absolute inset-0 saturate-100 transition-all duration-500 group-hover:scale-110 md:saturate-0 md:group-hover:saturate-100"
        style={{
          backgroundImage: `url(${imgSrc})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-black/10 md:group-hover:opacity-50 transition-opacity duration-500 z-10" />
      <div className="relative z-20 flex h-full flex-col justify-end p-6 text-white transition-colors duration-500">
        <ArrowRight className="absolute top-6 right-6 w-10 h-10 transition-transform duration-500 group-hover:-rotate-45 text-white" />
        <div style={{ paddingLeft: '24px', paddingBottom: '16px' }}>
          <h4 className="flex flex-wrap gap-x-2 gap-y-1 !text-white m-0" style={{ color: 'white' }}>
            {heading.split(" ").map((word, wordIndex) => (
              <div key={wordIndex} className="flex">
                {word.split("").map((letter, letterIndex) => (
                  <AnimatedLetter letter={letter} key={letterIndex} />
                ))}
              </div>
            ))}
          </h4>
        </div>
      </div>
    </motion.div>
  );
};

// --- AnimatedLetter Helper Component ---
interface AnimatedLetterProps {
  letter: string;
}

const letterVariants: Variants = {
  hover: {
    y: "-50%",
  },
};

const AnimatedLetter = ({ letter }: AnimatedLetterProps) => {
  return (
    <div className="inline-block h-8 md:h-10 overflow-hidden font-semibold text-2xl md:text-4xl leading-none">
      <motion.span
        className="flex min-w-0.5 md:min-w-1 flex-col h-[200%]"
        style={{ y: "0%" }}
        variants={letterVariants}
        transition={{ duration: 0.5 }}
      >
        <span className="flex-1 flex items-center justify-center">{letter === " " ? "\u00A0" : letter}</span>
        <span className="flex-1 flex items-center justify-center">{letter === " " ? "\u00A0" : letter}</span>
      </motion.span>
    </div>
  );
};
