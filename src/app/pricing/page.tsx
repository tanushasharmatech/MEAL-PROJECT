import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PlanCard from '@/components/PlanCard';
import { PLANS } from '@/data/constants';
import { ShieldCheck, Zap, Heart, Sparkles } from 'lucide-react';

const PricingPage = () => {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-foreground/5">
      <Navbar />
      
      {/* Header */}
      <section className="pt-32 pb-20 lg:pt-48 bg-white dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-foreground mb-6">Choose Your <span className="text-gradient">Plan</span></h1>
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            Flexible subscriptions designed for your lifestyle. No commitments, skip or cancel anytime.
          </p>
          
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2 text-foreground/50 font-bold">
              <ShieldCheck className="text-green w-5 h-5" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2 text-foreground/50 font-bold">
              <Zap className="text-primary w-5 h-5" />
              <span>Fast Delivery</span>
            </div>
            <div className="flex items-center gap-2 text-foreground/50 font-bold">
              <Heart className="text-secondary w-5 h-5" />
              <span>Nutritionist Approved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-24 -mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {PLANS.map((plan, i) => (
              <PlanCard key={i} {...plan} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table (Mobile Friendly Hint) */}
      <section className="py-24 bg-white dark:bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4">Compare Features</h2>
            <p className="text-foreground/50">Find the right fit for your goals.</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-foreground/5">
                  <th className="py-6 font-black text-foreground/40 uppercase tracking-widest text-xs">Features</th>
                  <th className="py-6 font-black text-primary uppercase tracking-widest text-xs text-center">Starter</th>
                  <th className="py-6 font-black text-secondary uppercase tracking-widest text-xs text-center">Pro</th>
                  <th className="py-6 font-black text-green uppercase tracking-widest text-xs text-center">Elite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-foreground/5">
                {[
                  { name: 'Meals per week/month', starter: '5 / week', pro: '20 / month', elite: 'Unlimited' },
                  { name: 'Delivery Frequency', starter: 'Standard', pro: 'Free & Fast', elite: 'VIP Priority' },
                  { name: 'Custom Selection', starter: 'Limited', pro: 'Full Access', elite: 'Full Access' },
                  { name: 'AI Recommendations', starter: 'No', pro: 'Standard', elite: 'Personalized' },
                  { name: 'Exclusive Chef Specials', starter: 'No', pro: 'No', elite: 'Yes' },
                  { name: 'Cancel / Skip Weeks', starter: 'Yes', pro: 'Yes', elite: 'Yes' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-foreground/5 transition-colors group">
                    <td className="py-6 font-bold text-foreground/80">{row.name}</td>
                    <td className="py-6 text-center text-foreground/60">{row.starter}</td>
                    <td className="py-6 text-center text-foreground/90 font-bold">{row.pro}</td>
                    <td className="py-6 text-center text-foreground/60">{row.elite}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Mini */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-foreground rounded-[3rem] p-12 text-background relative overflow-hidden">
            <Sparkles className="absolute top-8 right-8 text-primary w-12 h-12 opacity-20" />
            <h3 className="text-3xl font-black mb-10">Frequently Asked Questions</h3>
            
            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-xl mb-2 text-primary">Can I skip a week?</h4>
                <p className="text-background/60">Absolutely! You can pause or skip any delivery week directly from your dashboard with just one click.</p>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2 text-primary">When are meals delivered?</h4>
                <p className="text-background/60">We deliver every Monday morning between 8 AM and 12 PM. You'll receive a notification when your box is at your door.</p>
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2 text-primary">Are the containers recyclable?</h4>
                <p className="text-background/60">Yes! All our meal trays and packaging are 100% recyclable and BPA-free.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PricingPage;
