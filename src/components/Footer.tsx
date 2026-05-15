import React from 'react';
import Link from 'next/link';
import { UtensilsCrossed, Camera, MessageCircle, Send, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg">
                <UtensilsCrossed className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white">Bhojan</span>
            </Link>
            <p className="text-background/60 leading-relaxed">
              Delicious, healthy, and customizable meals delivered right to your doorstep. Join our subscription for a better life.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <Camera className="w-5 h-5" />
              </Link>
              <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <MessageCircle className="w-5 h-5" />
              </Link>
              <Link href="#" className="bg-white/10 p-2 rounded-full hover:bg-primary transition-colors">
                <Send className="w-5 h-5" />
              </Link>
            </div>
          </div>


          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-background/60">
              <li><Link href="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
              <li><Link href="/pricing" className="hover:text-primary transition-colors">Subscription Plans</Link></li>
              <li><Link href="/admin/analytics" className="hover:text-primary transition-colors">Admin Analytics</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary transition-colors">User Dashboard</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Rewards Program</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Refer a Friend</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-background/60">
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Shipping Info</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-background/60">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Foodie Street, Gourmet City, GC 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 000-1234</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>hello@mealmaster.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-background/40 text-sm">
          <p>© {new Date().getFullYear()} Bhojan. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Powered by Fresh Ingredients</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
