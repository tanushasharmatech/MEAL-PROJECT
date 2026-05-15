"use client";

import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlanCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  recommended?: boolean;
  color: 'primary' | 'secondary' | 'green';
}

const PlanCard: React.FC<PlanCardProps> = ({
  name,
  price,
  period,
  description,
  features,
  recommended,
  color
}) => {
  const colorMap = {
    primary: 'bg-primary border-primary',
    secondary: 'bg-secondary border-secondary',
    green: 'bg-green border-green',
  };

  const textColorMap = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    green: 'text-green',
  };

  const lightBgMap = {
    primary: 'bg-primary/5',
    secondary: 'bg-secondary/5',
    green: 'bg-green/5',
  };

  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className={`relative p-8 rounded-[2rem] border-2 transition-all ${recommended ? colorMap[color] + ' text-white shadow-2xl scale-105 z-10' : 'bg-background border-foreground/5 text-foreground shadow-lg'}`}
    >
      {recommended && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-zinc-900 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-md">
          Most Popular
        </div>
      )}


      <div className="mb-8">
        <h3 className={`text-2xl font-black mb-2 ${recommended ? 'text-white' : textColorMap[color]}`}>{name}</h3>
        <p className={`text-sm ${recommended ? 'text-white/70' : 'text-foreground/50'}`}>{description}</p>
      </div>

      <div className="mb-8 flex items-baseline gap-1">
        <span className="text-5xl font-black">₹{price}</span>
        <span className={`text-sm font-bold ${recommended ? 'text-white/60' : 'text-foreground/30'}`}>/{period}</span>
      </div>


      <div className="space-y-4 mb-10">
        {features.map((feature, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className={`mt-1 p-0.5 rounded-full ${recommended ? 'bg-white text-zinc-900' : 'bg-foreground/5 ' + textColorMap[color]}`}>
              <Check className="w-3.5 h-3.5" />
            </div>
            <span className={`text-sm font-medium ${recommended ? 'text-white/90' : 'text-foreground/70'}`}>{feature}</span>
          </div>
        ))}
      </div>

      <button className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${recommended ? 'bg-white text-zinc-900 hover:bg-zinc-100 shadow-xl' : 'bg-foreground text-background hover:opacity-90'}`}>
        Get Started
        <ArrowRight className="w-4 h-4" />
      </button>

      {!recommended && (
        <div className={`absolute top-6 right-8 w-12 h-12 rounded-full opacity-10 ${colorMap[color]}`} />
      )}
    </motion.div>
  );
};

export default PlanCard;
