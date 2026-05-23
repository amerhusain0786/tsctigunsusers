import React from 'react';
import { ShoppingBag, User, HelpCircle } from 'lucide-react';

export default function Navbar({ onNavigate, cartCount }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800/80 z-50 px-4 md:px-8 flex items-center justify-between">
      {/* Brand Anchor */}
      <button 
        type="button"
        onClick={() => onNavigate('home')} 
        className="text-sm font-black tracking-tighter text-white uppercase flex items-center gap-1.5 focus:outline-none"
      >
        💥 TACTICS <span className="text-amber-500">MINIATURE</span>
      </button>

      {/* Control Actions Row */}
      <div className="flex items-center gap-4">
        {/* Support Button Link */}
        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="hidden md:flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-amber-500 transition-colors"
        >
          <HelpCircle className="h-4 w-4 text-amber-500" />
          Support Desk
        </button>

        {/* Global Cart Link Trigger */}
        <button
          type="button"
          onClick={() => onNavigate('cart')}
          className="relative p-2 text-neutral-400 hover:text-white transition-colors"
          aria-label="Open Shopping Cart"
        >
          <ShoppingBag className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-amber-500 text-neutral-950 text-[10px] font-black h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
              {cartCount}
            </span>
          )}
        </button>

        {/* Profile / Account Tracking Anchor */}
        <button
          type="button"
          onClick={() => onNavigate('account')}
          className="p-2 text-neutral-400 hover:text-white transition-colors"
          aria-label="User Account"
        >
          <User className="h-5 w-5" />
        </button>
      </div>
    </nav>
  );
}