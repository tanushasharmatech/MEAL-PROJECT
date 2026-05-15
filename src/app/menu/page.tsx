"use client";

import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MealCard from '@/components/MealCard';
import { MEALS } from '@/data/constants';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MenuPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeCuisine, setActiveCuisine] = useState('All');
  const [maxCalories, setMaxCalories] = useState(600);

  const categories = ['All', 'Veg', 'Non-Veg'];
  const cuisines = ['All', ...Array.from(new Set(MEALS.map(m => m.cuisine)))];

  const filteredMeals = useMemo(() => {
    return MEALS.filter(meal => {
      const matchesSearch = meal.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           meal.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || meal.category === activeCategory;
      const matchesCuisine = activeCuisine === 'All' || meal.cuisine === activeCuisine;
      const matchesCalories = meal.calories <= maxCalories;

      return matchesSearch && matchesCategory && matchesCuisine && matchesCalories;
    });
  }, [searchQuery, activeCategory, activeCuisine, maxCalories]);

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-foreground/5">
      <Navbar />
      
      <section className="pt-32 pb-12 lg:pt-40 bg-white dark:bg-background border-b border-foreground/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-black text-foreground">Explore Our <span className="text-gradient">Menu</span></h1>
              <p className="text-foreground/60 max-w-lg">Discover fresh, chef-prepared meals delivered to your door. Use filters to find the perfect meal for your goals.</p>
            </div>
            
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search meals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-foreground/10 focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background transition-all"
              />
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-primary/5 text-primary px-4 py-2 rounded-xl font-bold">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </div>
            
            <div className="flex gap-2 p-1 bg-foreground/5 rounded-xl">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeCategory === cat ? 'bg-background text-primary shadow-lg' : 'text-foreground/60 hover:text-foreground'}`}
                >
                  {cat}
                </button>
              ))}
            </div>


            <select 
              value={activeCuisine}
              onChange={(e) => setActiveCuisine(e.target.value)}
              className="px-4 py-2 rounded-xl bg-foreground/5 dark:bg-white/10 text-foreground text-sm font-bold border-none focus:ring-2 focus:ring-primary/20 outline-none cursor-pointer"
            >
              {cuisines.map(c => (
                <option key={c} value={c} className="bg-white dark:bg-zinc-900 text-foreground">
                  {c} Cuisine
                </option>
              ))}
            </select>


            <div className="flex items-center gap-4 bg-foreground/5 px-4 py-2 rounded-xl flex-1 md:flex-none">
              <span className="text-sm font-bold text-foreground/50 shrink-0">Max Cal: {maxCalories}</span>
              <input 
                type="range" 
                min="300" 
                max="600" 
                step="10"
                value={maxCalories}
                onChange={(e) => setMaxCalories(parseInt(e.target.value))}
                className="accent-primary w-full md:w-32"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredMeals.length > 0 ? (
            <motion.div 
              layout
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {filteredMeals.map((meal) => (
                  <motion.div
                    key={meal.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MealCard {...meal} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="text-center py-20">
              <div className="bg-foreground/5 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-foreground/20" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">No meals found</h3>
              <p className="text-foreground/50">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                  setActiveCuisine('All');
                  setMaxCalories(600);
                }}
                className="mt-6 text-primary font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default MenuPage;
