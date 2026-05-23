import React from 'react';
import { Crosshair, ShoppingCart, User, Search } from 'lucide-react';

export default function BottomNav({ activeTab, onChangeTab, cartCount }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-neutral-900 border-t border-neutral-800/80 px-6 py-2.5 flex items-center justify-between shadow-2xl">
      
      <button 
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center gap-1 focus:outline-none ${activeTab === 'home' || activeTab === 'details' ? 'text-amber-500' : 'text-neutral-400'}`}
      >
        <Crosshair className="h-5 w-5" />
        <span className="text-[10px] font-bold tracking-wide">Shop</span>
      </button>

      <button 
        onClick={() => onChangeTab('cart')}
        className={`flex flex-col items-center gap-1 relative focus:outline-none ${activeTab === 'cart' ? 'text-amber-500' : 'text-neutral-400'}`}
      >
        <ShoppingCart className="h-5 w-5" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-2 bg-amber-500 text-neutral-950 text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center animate-pulse">
            {cartCount}
          </span>
        )}
        <span className="text-[10px] font-medium tracking-wide">Cart</span>
      </button>

      <button 
        onClick={() => onChangeTab('account')}
        className={`flex flex-col items-center gap-1 focus:outline-none ${activeTab === 'account' ? 'text-amber-500' : 'text-neutral-400'}`}
      >
        <User className="h-5 w-5" />
        <span className="text-[10px] font-medium tracking-wide">Account</span>
      </button>

    </div>
  );
}   