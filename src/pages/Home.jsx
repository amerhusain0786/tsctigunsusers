import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import HeroBanner from '../components/HeroBanner';
import AttachmentGrid from '../components/AttachmentGrid';
import { attachmentsData } from '../data/attachments'; // Imported to render directly in the main grid
import { Flame, Target, ShoppingCart, Check } from 'lucide-react';

export default function Home({ onProductClick, onAddToCart, cartItems }) {
  // Added "Attachments" directly to the filtering sequence list array layout
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "Rifles", "Pistols", "Attachments"];

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  // Smoothly scrolls down to the product selector catalog when banner button is clicked
  const handleBannerRedirect = () => {
    const targetSection = document.getElementById('catalog-view');
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="animate-fadeIn">
      {/* 1. MARKETING ALERT TICKER */}
      <div className="bg-amber-500 text-neutral-950 text-[11px] font-black tracking-wide uppercase py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <Flame className="h-3.5 w-3.5 fill-current" />
        <span>Free Shipping Across India + Cash On Delivery Available</span>
      </div>

      {/* 2. INITIAL HEADING BRAND DISPLAY HERO */}
      <section className="px-4 pt-6 pb-2 max-w-7xl mx-auto md:px-8 text-center md:text-left">
        <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800/80 rounded-xl p-5 md:p-8 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 p-8 opacity-10 hidden md:block">
            <Target className="h-40 w-40 text-amber-500" />
          </div>
          <span className="text-[10px] font-black tracking-widest text-amber-500 uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded">
            India's #1 Miniature Hub
          </span>
          <h1 className="text-2xl md:text-5xl font-black tracking-tight text-white uppercase mt-4">
            Tactics In Miniature
          </h1>
          <p className="text-neutral-400 text-xs md:text-base mt-2 max-w-md leading-relaxed">
            Heavy, authentic die-cast metal non-firing collectible replicas with operational mechanical components.
          </p>
        </div>
      </section>

      {/* 3. NEW FEATURED OFFER & HOT DROP BANNER */}
      <section className="px-4 py-2 max-w-7xl mx-auto md:px-8">
        <HeroBanner onActionClick={handleBannerRedirect} />
      </section>

      {/* 4. CATEGORY CHIPS WITH ANCHOR IDENTIFIER */}
      <section id="catalog-view" className="scroll-mt-20 px-4 py-4 max-w-7xl mx-auto md:px-8">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-right">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all duration-200 whitespace-nowrap border ${
                activeCategory === category
                  ? 'bg-amber-500 text-neutral-950 border-amber-500 shadow-md shadow-amber-500/10'
                  : 'bg-neutral-900 text-neutral-400 border-neutral-800 active:border-neutral-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* 5. MAIN RESPONSIVE SELECTION GRID */}
      <main className="max-w-7xl mx-auto px-3 md:px-8 pt-2 pb-12">
        
        {/* CONDITION A: If active category is NOT Attachments, we show our standard base products */}
        {activeCategory !== "Attachments" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-6">
            {filteredProducts.map((product) => {
              const isAlreadyInCart = cartItems.some(item => item.id === product.id);

              return (
                <div 
                  key={product.id} 
                  className="bg-neutral-900 border border-neutral-800/60 rounded-xl p-2.5 flex flex-col justify-between group hover:border-neutral-700/80 transition-colors"
                >
                  <div 
                    onClick={() => onProductClick(product)} 
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => { if (e.key === 'Enter') onProductClick(product); }}
                  >
                    <ProductCard product={product} />
                  </div>

                  <div className="mt-3 pt-2 border-t border-neutral-800/60">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      className={`w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 ${
                        isAlreadyInCart 
                          ? 'bg-neutral-950 border border-neutral-800 text-neutral-400' 
                          : 'bg-amber-500 hover:bg-amber-600 text-neutral-950 shadow-md shadow-amber-500/5'
                      }`}
                    >
                      {isAlreadyInCart ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500 stroke-[3]" />
                          <span>Added To Locker</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add To Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CONDITION B: If active category IS Attachments, display accessories inside the product grid layout structure */}
        {activeCategory === "Attachments" && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-6 animate-fadeIn">
            {attachmentsData.map((addon) => {
              const isAlreadyInCart = cartItems.some(item => item.id === addon.id);

              return (
                <div 
                  key={addon.id} 
                  className="bg-neutral-900 border border-neutral-800/60 rounded-xl p-2.5 flex flex-col justify-between group hover:border-neutral-700/80 transition-colors"
                >
                  {/* Visual Presentation Area matching ProductCard layout rules perfectly */}
                  <div>
                    <div className="relative aspect-square w-full bg-neutral-950 rounded-lg overflow-hidden border border-neutral-800/40 flex items-center justify-center shadow-inner mb-2.5">
                      <span className="absolute top-2 left-2 z-10 bg-neutral-900/90 text-[9px] font-black text-amber-500 px-2 py-0.5 rounded border border-neutral-800 uppercase tracking-widest">
                        {addon.category}
                      </span>
                      <img 
                        src={addon.image} 
                        alt={addon.name} 
                        className="w-4/5 h-4/5 object-contain opacity-95 transform transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    
                    <h3 className="text-white font-black uppercase text-xs tracking-wide line-clamp-1 mb-0.5">
                      {addon.name}
                    </h3>
                    <p className="text-neutral-500 text-[10px] font-mono mb-2 truncate">
                      {addon.spec}
                    </p>
                    <div className="text-sm font-black text-white font-mono">
                      ₹{addon.price}
                    </div>
                  </div>

                  {/* Operational Action Button Row */}
                  <div className="mt-3 pt-2 border-t border-neutral-800/60">
                    <button
                      type="button"
                      onClick={() => onAddToCart(addon)}
                      className={`w-full py-2 rounded-lg text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-200 active:scale-95 ${
                        isAlreadyInCart 
                          ? 'bg-neutral-950 border border-neutral-800 text-neutral-400' 
                          : 'bg-amber-500 hover:bg-amber-600 text-neutral-950 shadow-md shadow-amber-500/5'
                      }`}
                    >
                      {isAlreadyInCart ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500 stroke-[3]" />
                          <span>Equipped</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>Add To Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </main>

      {/* 6. COMPATIBLE FOLLOWER SUBSECTION LAYER (Fallback contextual anchor for explicit multi-views) */}
      {activeCategory === "All" && (
        <section className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
          <AttachmentGrid 
            showAll={true}
            onAddAttachment={onAddToCart}
            cartItems={cartItems}
          />
        </section>
      )}
    </div>
  );
}