import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const BeforeAfterCard = ({ beforeImage, afterImage, location, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group"
    >
      <div
        className="before-after-container cursor-pointer h-80"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={beforeImage}
          alt={`${location} before renovation`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <img
          src={afterImage}
          alt={`${location} after renovation`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-navy/90 text-white text-sm font-medium px-3 py-1.5 rounded-full">
            {isHovered ? 'After' : 'Before'}
          </span>
        </div>
        <div className="absolute top-4 right-4 z-20 bg-gold/90 text-navy text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
          <Star className="h-3 w-3 fill-current" />
          Client Verified
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-navy font-semibold text-lg">{location}</p>
        <p className="text-muted-foreground text-sm">Hover to see transformation</p>
      </div>
    </motion.div>
  );
};

export default BeforeAfterCard;