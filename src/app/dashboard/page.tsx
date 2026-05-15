"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Image from 'next/image';
import { 
  Calendar as CalendarIcon, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  TrendingUp, 
  Award, 
  Clock,
  Flame
} from 'lucide-react';
import { motion } from 'framer-motion';
import { MEALS } from '@/data/constants';
import LogoutButton from '@/components/LogoutButton';
import { Loader2, ShoppingBag, Star, TrendingUp as TrendingUpIcon } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const DashboardPage = () => {
  const router = useRouter();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [currentWeek, setCurrentWeek] = useState(0);

  const [plannedMeals, setPlannedMeals] = useState<{day: string, meal: any | null}[]>(
    days.map(day => ({ day, meal: null }))
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);

  const totalNutrition = React.useMemo(() => {
    return plannedMeals.reduce((acc, item) => {
      if (item.meal) {
        acc.calories += item.meal.calories;
        acc.protein += (item.meal.protein || 0);
      }
      return acc;
    }, { calories: 0, protein: 0 });
  }, [plannedMeals]);

  const calorieGoal = 2200;
  const proteinGoal = 150;
  const caloriePercentage = Math.min((totalNutrition.calories / calorieGoal) * 100, 100);
  const proteinPercentage = Math.min((totalNutrition.protein / proteinGoal) * 100, 100);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(res => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then(data => {
        setUser(data.user);
        setIsLoadingUser(false);
      })
      .catch(() => {
        router.push('/auth/login');
      });
  }, [router]);

  if (isLoadingUser) {
    return (
      <main className="min-h-screen bg-zinc-50 dark:bg-foreground/5 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </main>
    );
  }

  const handleSelectMeal = (meal: any) => {
    if (selectedDayIndex !== null) {
      const newMeals = [...plannedMeals];
      newMeals[selectedDayIndex].meal = meal;
      setPlannedMeals(newMeals);
      setIsModalOpen(false);
    }
  };

  const handleAddSuggested = (meal: any) => {
    const firstEmptyIndex = plannedMeals.findIndex(m => m.meal === null);
    if (firstEmptyIndex !== -1) {
      const newMeals = [...plannedMeals];
      newMeals[firstEmptyIndex].meal = meal;
      setPlannedMeals(newMeals);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-foreground/5">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Sidebar / Profile Summary */}
          <aside className="lg:col-span-1 space-y-8">
            <div className="bg-white dark:bg-background p-8 rounded-[2.5rem] shadow-xl border border-foreground/5 text-center">
              <div className="relative w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary">
                <Image 
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" 
                  alt="Profile" 
                  fill 
                  className="object-cover"
                />
              </div>
              <h2 className="text-2xl font-black text-foreground">{user?.name || 'User'}</h2>
              <div className="mb-6 flex justify-center mt-4">
                <LogoutButton />
              </div>
              
              <div className="flex justify-center gap-4 border-t border-foreground/5 pt-6">
                <div>
                  <p className="text-xl font-bold text-primary">12</p>
                  <p className="text-[10px] uppercase font-black tracking-widest text-foreground/30">Streak</p>
                </div>
                <div className="w-px h-10 bg-foreground/5"></div>
                <div>
                  <p className="text-xl font-bold text-secondary">48</p>
                  <p className="text-[10px] uppercase font-black tracking-widest text-foreground/30">Meals</p>
                </div>
              </div>
            </div>

            <div className="bg-foreground text-background p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp className="text-primary w-5 h-5" />
                  Your Progress
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="opacity-60">Calories Target</span>
                      <span className="font-bold">{totalNutrition.calories.toLocaleString()} / {calorieGoal.toLocaleString()}</span>
                    </div>
                    <div className="w-full h-2 bg-background/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${caloriePercentage}%` }}
                        className="bg-primary h-full rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="opacity-60">Protein Goal</span>
                      <span className="font-bold">{totalNutrition.protein}g / {proteinGoal}g</span>
                    </div>
                    <div className="w-full h-2 bg-background/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${proteinPercentage}%` }}
                        className="bg-secondary h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content / Planner */}
          <section className="lg:col-span-3 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h1 className="text-4xl font-black text-foreground">Meal <span className="text-gradient">Planner</span></h1>
                <p className="text-foreground/50">Manage your weekly nutrition and choices.</p>
              </div>
              
              <div className="flex items-center gap-4 bg-white dark:bg-background p-2 rounded-2xl shadow-sm border border-foreground/5">
                <button className="p-2 hover:bg-foreground/5 rounded-xl transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="px-4 flex items-center gap-2 font-bold text-sm">
                  <CalendarIcon className="w-4 h-4 text-primary" />
                  <span>April 27 - May 03</span>
                </div>
                <button className="p-2 hover:bg-foreground/5 rounded-xl transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-7 gap-4">
              {plannedMeals.map((item, i) => (
                <div key={i} className="space-y-3">
                  <p className="text-center font-black text-xs uppercase tracking-widest text-foreground/30">{item.day}</p>
                  <div 
                    onClick={() => { setSelectedDayIndex(i); setIsModalOpen(true); }}
                    className={`aspect-[3/4] rounded-3xl border-2 border-dashed transition-all cursor-pointer group flex flex-col overflow-hidden ${item.meal ? 'border-primary/20 bg-white dark:bg-background' : 'border-foreground/10 hover:border-primary/40 hover:bg-primary/5'}`}
                  >
                    {item.meal ? (
                      <>
                        <div className="relative h-1/2 w-full">
                          <Image src={item.meal.image} alt={item.meal.name} fill className="object-cover" />
                          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1 rounded-lg">
                            <Settings className="w-3 h-3 text-foreground" />
                          </div>
                        </div>
                        <div className="p-3 flex flex-col justify-between flex-1">
                          <p className="text-[10px] font-black leading-tight text-foreground line-clamp-2">{item.meal.name}</p>
                          <div className="flex items-center gap-1 text-[8px] font-bold text-foreground/40 mt-2">
                            <Flame className="w-2.5 h-2.5 text-primary" />
                            <span>{item.meal.calories} kcal</span>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="flex flex-col items-center justify-center flex-1 p-4 text-center">
                        <Plus className="w-6 h-6 text-foreground/20 group-hover:text-primary transition-colors mb-2" />
                        <span className="text-[8px] font-black uppercase tracking-widest text-foreground/20 group-hover:text-primary transition-colors">Add Meal</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {plannedMeals.some(m => m.meal !== null) && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-end pt-4"
              >
                <button 
                  onClick={() => router.push('/pricing')} 
                  className="bg-primary text-white font-black py-4 px-10 rounded-full shadow-2xl hover:scale-105 hover:shadow-primary/30 transition-all text-lg flex items-center gap-2"
                >
                  Proceed to Subscription Plans
                  <ChevronRight className="w-6 h-6" />
                </button>
              </motion.div>
            )}

            <div className="bg-white dark:bg-background p-10 rounded-[3rem] shadow-xl border border-foreground/5">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black flex items-center gap-3">
                  <Award className="text-primary w-8 h-8" />
                  AI Suggested for You
                </h3>
                <button className="text-sm font-bold text-primary hover:underline">Refresh</button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {MEALS.slice(4, 6).map((meal, i) => (
                  <div key={i} className="flex gap-6 items-center p-4 rounded-3xl border border-foreground/5 hover:border-primary/20 transition-all group">
                    <div className="relative w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                      <Image src={meal.image} alt={meal.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-lg">{meal.name}</h4>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/40">
                          <Flame className="w-3 h-3 text-primary" />
                          <span>{meal.calories} kcal</span>
                        </div>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/40">
                          <Clock className="w-3 h-3 text-green" />
                          <span>{meal.time}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleAddSuggested(meal)}
                        className="text-xs font-black uppercase tracking-widest text-primary flex items-center gap-1 pt-2 hover:opacity-70 transition-opacity"
                      >
                        Add to plan
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* NEW: Integrated Analytics Section */}
            <DashboardAnalytics />

            {/* NEW: Review Submission Section */}
            <DashboardReview />
          </section>

        </div>
      </div>

      <Footer />

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-background rounded-[2.5rem] p-8 max-w-4xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-foreground/10">
            <div className="flex justify-between items-center mb-8 sticky top-0 bg-white dark:bg-background pb-4 z-10 border-b border-foreground/5">
              <h2 className="text-3xl font-black text-foreground">
                Select a Meal for <span className="text-primary">{selectedDayIndex !== null ? days[selectedDayIndex] : ''}</span>
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
                <Plus className="w-8 h-8 rotate-45 text-foreground/50 hover:text-foreground" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {MEALS.map((meal, i) => (
                <div 
                  key={i} 
                  onClick={() => handleSelectMeal(meal)} 
                  className="bg-zinc-50 dark:bg-foreground/5 rounded-3xl p-4 cursor-pointer hover:border-primary/50 border-2 border-transparent transition-all hover:scale-105 group"
                >
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-4">
                    <Image src={meal.image} alt={meal.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <h4 className="font-bold text-lg mb-2 line-clamp-1">{meal.name}</h4>
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/40">
                      <Flame className="w-3 h-3 text-primary" />
                      <span>{meal.calories} kcal</span>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-foreground/40">
                      <Clock className="w-3 h-3 text-green" />
                      <span>{meal.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

const DashboardReview = () => {
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    
    setStatus('loading');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, rating })
      });
      const data = await res.json();
      
      if (data.success) {
        setStatus('success');
        setContent('');
        setRating(5);
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="bg-white dark:bg-background p-10 rounded-[3rem] shadow-xl border border-foreground/5 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black flex items-center gap-3">
          <Star className="text-primary w-8 h-8 fill-primary" />
          Leave a Review
        </h3>
        {status === 'success' && <span className="text-green-500 font-bold text-sm">Review Submitted!</span>}
        {status === 'error' && <span className="text-red-500 font-bold text-sm">Failed to submit</span>}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-bold text-foreground/60 mb-2">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star className={`w-8 h-8 ${rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-bold text-foreground/60 mb-2">Your Feedback</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-foreground/10 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none h-32"
            placeholder="Tell us what you liked or what needs improvement... (e.g. 'Too spicy', 'Late delivery', 'Delicious')"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={status === 'loading' || !content.trim()}
            className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Submit Review'}
          </button>
        </div>
      </form>
    </div>
  );
};

const DashboardAnalytics = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/analytics')
      .then(res => res.json())
      .then(json => {
        if (json.success) setData(json);
      });
  }, []);

  if (!data?.stats) return null;

  return (
    <div className="bg-white dark:bg-background p-10 rounded-[3rem] shadow-xl border border-foreground/5 space-y-8">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-primary w-8 h-8" />
        <h3 className="text-2xl font-black">Weekly Insights</h3>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="h-[250px]">
          <p className="text-sm font-bold text-foreground/40 mb-4 uppercase tracking-widest">Popularity by Region</p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.stats.popularity.slice(0, 5)}>
              <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="value" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="h-[250px]">
          <p className="text-sm font-bold text-foreground/40 mb-4 uppercase tracking-widest">Growth Forecast</p>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.predictions}>
              <defs>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1a1a1a', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="predicted_orders" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorOrders)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
