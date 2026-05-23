import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Truck, Package } from 'lucide-react';

export default function ProductDrawer({ product, isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && product && (
        <>
          {/* 1. DARK SEMI-TRANSPARENT BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* 2. THE SLIDE-UP DRAWER */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-0 left-0 right-0 z-50 max-h-[85vh] md:max-h-none md:max-w-lg md:mx-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:rounded-2xl bg-neutral-900 border-t md:border border-neutral-800 rounded-t-2xl p-5 overflow-y-auto shadow-2xl text-neutral-100"
          >
            {/* Top Drag Indicator bar for Mobile visual cue */}
            <div className="w-12 h-1 bg-neutral-700 rounded-full mx-auto mb-4 md:hidden" />

            {/* Header Area */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  {product.scale} Collectible
                </span>
                <h2 className="text-xl font-black text-white uppercase mt-2 tracking-tight">
                  {product.name}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 bg-neutral-800 rounded-full text-neutral-400 active:bg-neutral-700 active:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Product Media Representation Layout */}
            <div className="aspect-video w-full bg-neutral-950 rounded-lg overflow-hidden mb-4 border border-neutral-800/80">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover opacity-90"
              />
            </div>

            {/* Price block */}
            <div className="mb-4">
              <span className="text-neutral-500 text-[10px] block font-black uppercase tracking-wider">Price</span>
              <span className="text-2xl font-black text-white">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            </div>

            {/* Description details */}
            <div className="space-y-2 mb-6">
              <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Specifications & Mechanics</h4>
              <p className="text-neutral-300 text-sm leading-relaxed bg-neutral-950/40 p-3 rounded-lg border border-neutral-800/40">
                {product.description}
              </p>
            </div>

            {/* Perks grid specialized for Indian market habits */}
            <div className="grid grid-cols-2 gap-2 mb-6 text-left">
              <div className="flex items-center gap-2 bg-neutral-950/20 p-2.5 rounded border border-neutral-800/40">
                <Truck className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <span className="text-[11px] font-medium text-neutral-400">Free Shipping & COD Available</span>
              </div>
              <div className="flex items-center gap-2 bg-neutral-950/20 p-2.5 rounded border border-neutral-800/40">
                <ShieldCheck className="h-4 w-4 text-amber-500 flex-shrink-0" />
                <span className="text-[11px] font-medium text-neutral-400">100% Legal Non-Firing Model</span>
              </div>
            </div>

            {/* Bottom Primary Action CTA Zone (Thumb Reachable) */}
            <div className="pt-2 border-t border-neutral-800 flex gap-3">
              <button 
                onClick={onClose}
                className="w-1/3 py-3 border border-neutral-700 font-bold rounded-xl text-xs uppercase tracking-wider text-neutral-400 active:bg-neutral-800"
              >
                Back
              </button>
              <button 
                disabled={!product.inStock}
                className={`w-2/3 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all duration-200 active:scale-[0.98] ${
                  product.inStock 
                    ? 'bg-amber-500 text-neutral-950 shadow-lg shadow-amber-500/10' 
                    : 'bg-neutral-800 text-neutral-600 cursor-not-allowed'
                }`}
              >
                {product.inStock ? 'Add to Tactical Cart' : 'Out of Stock'}
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}