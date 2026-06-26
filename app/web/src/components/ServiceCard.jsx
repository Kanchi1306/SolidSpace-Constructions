import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ServiceCard = ({ icon: Icon, title, description, productId, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="construction-card gold-accent-top flex flex-col h-full"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="bg-gold/10 p-3 rounded-xl">
          <Icon className="h-8 w-8 text-gold" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-navy mb-2">{title}</h3>
        </div>
      </div>
      <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
        {description}
      </p>
      <Link to={`/product/${productId}`} className="mt-auto">
        <Button className="w-full btn-gold">
          Book Now
        </Button>
      </Link>
    </motion.div>
  );
};

export default ServiceCard;