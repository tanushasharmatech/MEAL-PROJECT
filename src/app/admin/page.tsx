"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { 
  Users, 
  Package, 
  CreditCard, 
  Plus, 
  Edit3, 
  Trash2, 
  BarChart3,
  Search,
  ChevronRight
} from 'lucide-react';
import { MEALS } from '@/data/constants';
import Image from 'next/image';

const AdminPage = () => {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-foreground/5">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-foreground"><span className="text-gradient">Bhojan</span> Admin</h1>

            <p className="text-foreground/50">Manage meals, users, and subscriptions.</p>
          </div>
          <button className="bg-primary text-white px-6 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-primary-dark transition-all">
            <Plus className="w-5 h-5" />
            Add New Meal
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { label: 'Total Users', value: '1,284', icon: Users, color: 'text-primary' },
              { label: 'Active Plans', value: '856', icon: CreditCard, color: 'text-secondary' },
              { label: 'Meals Delivered', value: '12.5k', icon: Package, color: 'text-green' },
              { label: 'Revenue', value: '₹4,20,000', icon: BarChart3, color: 'text-foreground' },
            ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-background p-8 rounded-[2rem] shadow-lg border border-foreground/5">
              <stat.icon className={`${stat.color} w-8 h-8 mb-4`} />
              <p className="text-sm font-black uppercase tracking-widest text-foreground/30 mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Analytics Card */}
        <div className="mb-12">
          <Link href="/admin/analytics" className="group bg-foreground text-background p-10 rounded-[3rem] shadow-xl flex flex-col md:flex-row items-center justify-between gap-8 hover:scale-[1.02] transition-all">
            <div className="flex items-center gap-6 text-center md:text-left">
              <div className="bg-primary/20 p-5 rounded-3xl group-hover:bg-primary/30 transition-colors">
                <BarChart3 className="w-12 h-12 text-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-black mb-2">Business Analytics</h2>
                <p className="text-background/50">View real-time customer sentiment, issue detection, and trend predictions.</p>
              </div>
            </div>
            <div className="bg-primary text-white p-4 rounded-2xl group-hover:px-8 transition-all font-bold flex items-center gap-2">
              Open Dashboard
              <ChevronRight className="w-5 h-5" />
            </div>
          </Link>
        </div>

        {/* Meal Management Table */}
        <div className="bg-white dark:bg-background rounded-[3rem] shadow-xl border border-foreground/5 overflow-hidden">
          <div className="p-8 border-b border-foreground/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h3 className="text-2xl font-black">Meal Inventory</h3>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search inventory..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-foreground/10 focus:outline-none bg-foreground/5 text-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-foreground/5 text-foreground/40 text-[10px] uppercase font-black tracking-widest">
                  <th className="py-6 px-8">Meal Details</th>
                  <th className="py-6 px-8">Category</th>
                  <th className="py-6 px-8">Cuisine</th>
                  <th className="py-6 px-8 text-center">Calories</th>
                  <th className="py-6 px-8 text-right">Price</th>
                  <th className="py-6 px-8 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/5">
                {MEALS.map((meal) => (
                  <tr key={meal.id} className="hover:bg-foreground/5 transition-colors group">
                    <td className="py-6 px-8">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-foreground/10">
                          <Image src={meal.image} alt={meal.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-bold text-foreground leading-tight">{meal.name}</p>
                          <p className="text-xs text-foreground/40 line-clamp-1">{meal.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-8">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${meal.category === 'Veg' ? 'bg-green/10 text-green' : 'bg-secondary/10 text-secondary'}`}>
                        {meal.category}
                      </span>
                    </td>
                    <td className="py-6 px-8 text-sm font-medium text-foreground/60">{meal.cuisine}</td>
                    <td className="py-6 px-8 text-center text-sm font-bold text-foreground/60">{meal.calories} kcal</td>
                    <td className="py-6 px-8 text-right font-black text-foreground">₹{meal.price}</td>

                    <td className="py-6 px-8">
                      <div className="flex items-center justify-center gap-3">
                        <button className="p-2 hover:bg-primary/10 rounded-lg text-primary transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-secondary/10 rounded-lg text-secondary transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-8 border-t border-foreground/5 flex justify-center">
            <button className="text-sm font-bold text-primary hover:underline">View More Inventory</button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default AdminPage;
