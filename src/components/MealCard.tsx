"use client";

import React from 'react';
import Image from 'next/image';
import { Plus, Flame, Clock, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface MealCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  calories: number;
  price: number;
  time: string;
  rating: number;
  tags: string[];
}

const MealCard: React.FC<MealCardProps> = ({
  name,
  description,
  image,
  calories,
  price,
  time,
  rating,
  tags
}) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="bg-background rounded-3xl overflow-hidden shadow-xl border border-foreground/5 transition-all hover:shadow-2xl group"
    >
      <div className="relative h-56 w-full overflow-hidden">
        <Image 
          src={image} 
          alt={name} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {tags.map(tag => (
            <span key={tag} className="bg-white/90 backdrop-blur-sm text-zinc-900 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
              {tag}
            </span>
          ))}
        </div>

        <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
          <Star className="w-3 h-3 fill-white" />
          {rating}
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">{name}</h3>
          <span className="text-xl font-black text-secondary">₹{price}</span>
        </div>

        
        <p className="text-foreground/60 text-sm mb-6 line-clamp-2 h-10">
          {description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-foreground/5">
          <div className="flex gap-4">
            <div className="flex items-center gap-1 text-foreground/40 text-xs font-medium">
              <Flame className="w-4 h-4 text-primary" />
              <span>{calories} kcal</span>
            </div>
            <div className="flex items-center gap-1 text-foreground/40 text-xs font-medium">
              <Clock className="w-4 h-4 text-green" />
              <span>{time}</span>
            </div>
          </div>
          
          <button className="bg-primary/10 hover:bg-primary text-primary hover:text-white p-2 rounded-xl transition-all active:scale-90">
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MealCard;
