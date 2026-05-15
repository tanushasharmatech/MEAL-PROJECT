"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Clock, Truck, Heart, ChevronRight, TrendingUp as TrendingUpIcon, Activity } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MealCard from '@/components/MealCard';
import { MEALS, TESTIMONIALS } from '@/data/constants';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 blur-3xl bg-primary"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-bold text-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span>Now delivering in your area!</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-black text-foreground leading-[1.1]">
                Eat Fresh, <br />
                <span className="text-gradient">Stay Healthy.</span>
              </h1>
              
              <p className="text-xl text-foreground/60 max-w-lg leading-relaxed">
                Customizable food subscription plans tailored to your goals. Fresh ingredients, chef-prepared meals, delivered to your door.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/menu" className="bg-primary hover:bg-primary-dark text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 transition-all hover:shadow-2xl hover:-translate-y-1 active:scale-95">
                  View Menu
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link href="/pricing" className="bg-foreground text-background px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-2 transition-all hover:bg-foreground/90 active:scale-95">
                  Start Subscription
                </Link>
              </div>
              
              <div className="flex items-center space-x-8 pt-4">
                <div>
                  <p className="text-3xl font-black text-foreground">15k+</p>
                  <p className="text-sm text-foreground/50">Happy Customers</p>
                </div>
                <div className="h-10 w-px bg-foreground/10"></div>
                <div>
                  <p className="text-3xl font-black text-foreground">50+</p>
                  <p className="text-sm text-foreground/50">Chef Recipes</p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                <Image 
                  src="/indian_thali.png" 
                  alt="Delicious Indian Thali" 
                  width={600} 
                  height={700}
                  className="w-full h-auto"
                />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -bottom-10 -left-10 z-20 bg-white dark:bg-zinc-900 p-6 rounded-3xl shadow-2xl flex items-center gap-4 animate-bounce">
                <div className="bg-green/20 p-3 rounded-2xl">
                  <Star className="text-green w-8 h-8 fill-green" />
                </div>
                <div>
                  <p className="font-black text-lg text-foreground">4.9/5 Rating</p>
                  <p className="text-sm text-foreground/50">Based on 2k+ reviews</p>
                </div>
              </div>
              
              <div className="absolute -top-10 -right-10 z-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-cream/30 dark:bg-foreground/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-primary font-black uppercase tracking-[0.2em] text-sm">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-black text-foreground">The best for your belly</h3>
            <p className="text-foreground/60">We focus on quality, taste, and nutrition to ensure you get the most out of every bite.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Truck, title: 'Fresh Daily Delivery', desc: 'Meals cooked fresh every morning and delivered to your door by lunchtime.' },
              { icon: Heart, title: 'Custom Meal Selection', desc: 'Choose exactly what you want from our rotating weekly menu.' },
              { icon: Clock, title: 'Flexible Subscription', desc: 'Pause, skip, or cancel your subscription anytime with zero hassle.' }
            ].map((item, i) => (
              <div key={i} className="bg-background p-10 rounded-[2.5rem] border border-foreground/5 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 group">
                <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors">
                  <item.icon className="text-primary w-8 h-8 group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-foreground/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Meals Carousel */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-primary font-black uppercase tracking-[0.2em] text-sm">Featured Meals</h2>
              <h3 className="text-4xl md:text-5xl font-black text-foreground">Chef's Special Picks</h3>
            </div>
            <Link href="/menu" className="flex items-center gap-2 text-primary font-bold text-lg hover:gap-4 transition-all">
              Explore Full Menu
              <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEALS.slice(0, 3).map((meal) => (
              <MealCard key={meal.id} {...meal} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h3 className="text-4xl md:text-5xl font-black mb-4">Loved by 15,000+ Foodies</h3>
            <div className="flex justify-center gap-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="text-primary fill-primary w-6 h-6" />)}
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="space-y-8 relative">
                <div className="text-primary text-6xl font-serif absolute -top-4 -left-4 opacity-30">"</div>
                <p className="text-xl italic text-background/80 relative z-10">
                  {t.content}
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-primary">
                    <Image src={t.image} alt={t.name} fill className="object-cover" />
                  </div>
                  <div>
                    <h5 className="font-bold">{t.name}</h5>
                    <p className="text-background/50 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Science & Analytics Section */}
      <section className="py-24 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="bg-white dark:bg-zinc-900 p-8 rounded-[3rem] shadow-2xl border border-foreground/5 space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-bold flex items-center gap-2">
                    <TrendingUpIcon className="text-primary w-5 h-5" />
                    Demand Trends
                  </h4>
                  <span className="text-xs font-bold text-green bg-green/10 px-3 py-1 rounded-full">+12% Growth</span>
                </div>
                <div className="h-64 w-full bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl flex items-end justify-between p-6 gap-2">
                  {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${h}%` }}
                      transition={{ delay: i * 0.1, duration: 0.8 }}
                      className="w-full bg-primary/40 rounded-t-lg relative group hover:bg-primary transition-colors"
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-foreground text-background text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h}%
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
                    <p className="text-sm text-foreground/50">Top Region</p>
                    <p className="text-lg font-bold">North India</p>
                  </div>
                  <div className="p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
                    <p className="text-sm text-foreground/50">Avg. Rating</p>
                    <p className="text-lg font-bold">4.85</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <div className="inline-flex items-center space-x-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full font-bold text-sm">
                <Activity className="w-4 h-4" />
                <span>Bhojan Intelligence</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight">
                Data-Driven <span className="text-gradient">Nutrition.</span>
              </h2>
              <p className="text-xl text-foreground/60 leading-relaxed">
                We use advanced machine learning to predict food trends, optimize delivery routes, and suggest the perfect meals for your dietary goals.
              </p>
              <ul className="space-y-4">
                {[
                  'Predictive meal popularity mapping',
                  'Calorie and macro-nutrient distribution analysis',
                  'Weekly demand forecasting for fresh ingredients',
                  'Personalized health outcome tracking'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-bold text-foreground/80">
                    <div className="bg-primary/20 p-1 rounded-full">
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link href="/analytics" className="inline-flex items-center gap-2 font-black text-primary hover:gap-4 transition-all text-lg">
                  Explore Bhojan Analytics
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="relative z-10 max-w-3xl mx-auto space-y-10">
              <h3 className="text-5xl md:text-7xl font-black leading-tight">Ready to transform your eating habits?</h3>
              <p className="text-xl text-white/80">Join now and get 20% off your first month!</p>
              <div className="flex justify-center">
                <Link href="/pricing" className="bg-white text-primary px-12 py-6 rounded-[2rem] font-black text-2xl hover:bg-cream transition-all hover:scale-105 shadow-xl active:scale-95">
                  Get Started Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
