import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TestimonialCard = ({ quote, name, projectType, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-warm-white rounded-2xl p-8 shadow-md h-full flex flex-col"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-gold text-gold" />
        ))}
      </div>
      <blockquote className="text-navy leading-relaxed mb-6 flex-1 text-lg">
        "{quote}"
      </blockquote>
      <div className="border-t border-navy/10 pt-4">
        <p className="font-semibold text-navy">{name}</p>
        <p className="text-sm text-muted-foreground">{projectType}</p>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;