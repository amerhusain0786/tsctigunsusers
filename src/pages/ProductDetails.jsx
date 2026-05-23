import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, Truck, Package, ShieldAlert, Star, ShoppingCart, Trash2, Settings2, CheckCircle2 } from 'lucide-react';
import AttachmentGrid from '../components/AttachmentGrid'; // Make sure this path is correct

export default function ProductDetails({ product, onBack, onAddToCart, onRemoveFromCartById, cartItems }) {
  const [selectedTab, setSelectedTab] = useState('specs');

  if (!product) return null;

  // Determine real-time state positioning relative to the global locker matrix
  const isAlreadyInCart = cartItems.some(item => item.id === product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 animate-fadeIn pb-24">
      {/* Back Control */}
      <button 
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-black text-neutral-400 hover:text-white uppercase tracking-wider mb-6 bg-neutral-900 border border-neutral-800 px-3 py-2 rounded-lg active:scale-95 transition-transform"
      >
        <ArrowLeft className="h-4 w-4 text-amber-500" />
        Back To Vault
      </button>

      {/* Main Structural Breakdown Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
        
        {/* Left Column: Fixed Media Deck */}
        <div className="space-y-4">
          <div className="relative aspect-square w-full bg-neutral-950 rounded-xl overflow-hidden border border-neutral-800/80 flex items-center justify-center shadow-inner">
            <span className="absolute top-4 left-4 z-10 bg-neutral-900/90 text-xs font-black text-neutral-300 px-2.5 py-1 rounded border border-neutral-800">
              {product.scale || '1:3 SCALE'}
            </span>
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover opacity-95"
            />
          </div>
        </div>

        {/* Right Column: Commercial Specifications Pane */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
              {product.category} Collection
            </span>
            <h1 className="text-3xl font-black text-white uppercase tracking-tight mt-1 mb-2">
              {product.name}
            </h1>

            <div className="flex items-center gap-1.5 mb-4">
              <div className="flex text-amber-500"><Star className="h-3.5 w-3.5 fill-current" /> <Star className="h-3.5 w-3.5 fill-current" /> <Star className="h-3.5 w-3.5 fill-current" /> <Star className="h-3.5 w-3.5 fill-current" /> <Star className="h-3.5 w-3.5 fill-current" /></div>
              <span className="text-xs text-neutral-400 font-bold">(4.9 Verified Indian Buyers)</span>
            </div>

            {/* Pricing Section Block */}
            <div className="bg-neutral-900/50 p-4 rounded-xl border border-neutral-800/60 mb-6">
              <span className="text-neutral-500 text-[10px] block font-black uppercase tracking-wider">MSRP inclusive of GST</span>
              <div className="flex items-center gap-3 mt-0.5">
                <span className="text-3xl font-black text-white">₹{product.price.toLocaleString('en-IN')}</span>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">In Stock</span>
              </div>
            </div>

            {/* Localized Info Row */}
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              <div className="bg-neutral-900 border border-neutral-800/40 p-3 rounded-lg flex items-center gap-3">
                <Truck className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-white">Free Logistics</h4>
                  <p className="text-[10px] text-neutral-400">Delivery in 3-5 days</p>
                </div>
              </div>
              <div className="bg-neutral-900 border border-neutral-800/40 p-3 rounded-lg flex items-center gap-3">
                <Package className="h-5 w-5 text-amber-500 flex-shrink-0" />
                <div>
                  <h4 className="text-[11px] font-black uppercase tracking-wider text-white">COD Option</h4>
                  <p className="text-[10px] text-neutral-400">Pay cash on delivery</p>
                </div>
              </div>
            </div>

            {/* Content Tabs */}
            <div className="border-b border-neutral-800 flex gap-6 text-sm font-bold mb-4">
              <button onClick={() => setSelectedTab('specs')} className={`pb-2 uppercase tracking-wider ${selectedTab === 'specs' ? 'text-amber-500 border-b-2 border-amber-500' : 'text-neutral-500'}`}>
                Overview
              </button>
              <button onClick={() => setSelectedTab('legal')} className={`pb-2 uppercase tracking-wider ${selectedTab === 'legal' ? 'text-amber-500 border-b-2 border-amber-500' : 'text-neutral-500'}`}>
                Legality
              </button>
            </div>

            <div className="text-neutral-300 text-sm leading-relaxed min-h-[100px]">
              {selectedTab === 'specs' ? (
                <div className="space-y-4">
                  <p className="bg-neutral-900/20 p-3.5 rounded-lg border border-neutral-800/60 text-sm">
                    {product.description || "Heavy diecast metallic miniature. Designed for collectors and desk display."}
                  </p>
                  
                  {/* NEW: Mechanical Feels Matrix */}
                  <div className="bg-neutral-950 border border-neutral-800/60 rounded-lg p-4">
                    <h4 className="flex items-center gap-2 text-[11px] font-black text-white uppercase tracking-widest mb-3">
                      <Settings2 className="h-4 w-4 text-amber-500" /> Mechanical Specs
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2 text-xs text-neutral-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span>Functional charging handle cycles backwards</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span>Spring-loaded trigger with audible click</span>
                      </li>
                      <li className="flex items-start gap-2 text-xs text-neutral-400">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                        <span>Removable magazine with functioning release button</span>
                      </li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="bg-amber-950/20 p-3.5 rounded-lg border border-amber-900/30 flex gap-3 text-neutral-400 text-xs">
                  <ShieldAlert className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p>
                    <strong>100% Safe & Compliant:</strong> This is a scaled non-firing static toy model replica miniature. It cannot be converted to fire real ammunition. Entirely compliant with Indian administrative safety regulations.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Core Checkout Anchor CTA Panel */}
          <div className="mt-8 pt-4 border-t border-neutral-800 flex flex-col gap-2">
            {!isAlreadyInCart ? (
              <button 
                onClick={() => onAddToCart(product)}
                className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 font-black uppercase py-4 rounded-xl text-xs tracking-widest transition-all duration-200 active:scale-98 shadow-xl flex items-center justify-center gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                Add To Tactical Locker
              </button>
            ) : (
              <div className="space-y-2">
                <div className="w-full bg-neutral-900 text-neutral-400 border border-neutral-800 font-bold text-center py-3.5 rounded-xl text-xs uppercase tracking-wide">
                  ✓ Replica Inside Your Locker
                </div>
                <button 
                  onClick={() => onRemoveFromCartById(product.id)}
                  className="w-full bg-red-950/30 hover:bg-red-950/50 border border-red-900/40 text-red-400 font-black uppercase py-3 rounded-xl text-[11px] tracking-widest transition-all flex items-center justify-center gap-2 active:scale-98"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove Item From Cart
                </button>
              </div>
            )}
          </div>

          {/* NEW: Dynamic Attachments Loadout Grid injected here */}
          <AttachmentGrid 
            baseProductId={product.id}
            baseProductName={product.name}
            onAddAttachment={onAddToCart}
            cartItems={cartItems}
          />

        </div>
      </div>
    </div>
  );
}