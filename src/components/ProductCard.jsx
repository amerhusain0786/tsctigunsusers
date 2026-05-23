import React from 'react';

export default function ProductCard({ product }) {
  return (
    <div className="bg-neutral-900 border border-neutral-800/60 rounded-lg md:rounded-xl overflow-hidden flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 shadow-xl group">
      
      {/* Image Block */}
      <div className="relative aspect-square bg-neutral-950 flex items-center justify-center overflow-hidden">
        <span className="absolute top-2 left-2 z-10 bg-neutral-900/90 text-[9px] md:text-xs font-black text-neutral-400 px-1.5 py-0.5 rounded border border-neutral-800">
          {product.scale}
        </span>
        
        {!product.inStock && (
          <div className="absolute inset-0 bg-neutral-950/80 z-10 flex items-center justify-center">
            <span className="bg-red-950 text-red-400 border border-red-900 font-bold uppercase text-[9px] md:text-xs px-2 py-0.5 rounded">
              Sold Out
            </span>
          </div>
        )}
        
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500" 
        />
      </div>

      {/* Details Block */}
      <div className="p-3 md:p-5 flex flex-col flex-grow justify-between">
        <div>
          <span className="hidden md:block text-xs font-semibold uppercase text-neutral-500 tracking-wider">
            {product.category}
          </span>
          <h3 className="font-bold text-white text-xs md:text-base tracking-tight line-clamp-1 md:mt-1 group-hover:text-amber-500 transition-colors">
            {product.name}
          </h3>
          <p className="hidden md:block text-neutral-400 text-xs mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="mt-3 md:mt-5 md:pt-4 md:border-t md:border-neutral-800 flex items-center justify-between">
          <div>
            <span className="hidden md:block text-neutral-500 text-[10px] font-bold uppercase tracking-wider">MSRP</span>
            <span className="text-sm md:text-lg font-black text-amber-500 md:text-white">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}