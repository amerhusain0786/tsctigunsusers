import React from 'react';
import { attachmentsData } from '../data/attachments';
import { Plus, Check, Layers } from 'lucide-react';

export default function AttachmentGrid({ baseProductId, baseProductName, onAddAttachment, cartItems }) {
  // Filter attachments down exclusively to parts that natively mount to this specific base replica
  const compatibleAttachments = attachmentsData.filter(attachment =>
    attachment.compatibleWith.map(String).includes(String(baseProductId))
  );

  if (compatibleAttachments.length === 0) return null;

  return (
    <div className="mt-6 border-t border-neutral-800/80 pt-6 animate-fadeIn">
      {/* SECTION TITLE LAYER */}
      <div className="flex items-center gap-2 mb-4">
        <Layers className="h-4 w-4 text-amber-500 animate-pulse" />
        <div>
          <h4 className="text-xs font-black uppercase text-white tracking-wider">
            Compatible Loadout Upgrades
          </h4>
          <p className="text-[11px] text-neutral-500">
            Modular add-ons engineered specifically to snap onto your <span className="text-amber-500 font-bold">{baseProductName}</span> platform.
          </p>
        </div>
      </div>

      {/* DYNAMIC ATTACHMENTS LAYOUT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {compatibleAttachments.map((addon) => {
          // Check if this specific attachment is already added inside the main checkout cart
          const isItemInCart = cartItems?.some(item => item.id === addon.id);

          return (
            <div 
              key={addon.id}
              className="bg-neutral-950 border border-neutral-900 rounded-xl p-3 flex items-center justify-between gap-3 hover:border-neutral-800/60 transition-all duration-200 group"
            >
              {/* Thumbnail Thumbnail Container */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-lg h-14 w-14 p-1 flex-shrink-0 overflow-hidden flex items-center justify-center">
                <img 
                  src={addon.image} 
                  alt={addon.name} 
                  className="object-contain w-full h-full transform transition-transform duration-300 group-hover:scale-110" 
                />
              </div>

              {/* Meta Parameters Layer */}
              <div className="flex-grow min-w-0">
                <span className="text-[9px] font-bold uppercase text-amber-500/80 bg-amber-500/5 px-1.5 py-0.5 rounded border border-amber-500/10 inline-block mb-1">
                  {addon.category}
                </span>
                <h5 className="text-neutral-200 font-black uppercase text-[11px] tracking-wide truncate">
                  {addon.name}
                </h5>
                <p className="text-neutral-500 text-[10px] truncate font-mono">
                  {addon.spec}
                </p>
              </div>

              {/* Pricing & Integration Trigger Column */}
              <div className="text-right flex-shrink-0 flex flex-col items-end gap-1.5">
                <span className="text-white font-black font-mono text-xs block">
                  ₹{addon.price}
                </span>
                
                <button
                  type="button"
                  onClick={() => onAddAttachment(addon)}
                  disabled={isItemInCart}
                  className={`px-2.5 py-1.5 rounded-lg font-black text-[9px] uppercase tracking-wider flex items-center gap-1 transition-all duration-200 ${
                    isItemInCart
                      ? 'bg-neutral-900 text-neutral-500 border border-neutral-800 cursor-not-allowed'
                      : 'bg-neutral-900 hover:bg-amber-500 text-neutral-300 hover:text-neutral-950 border border-neutral-800 hover:border-amber-500 shadow-sm'
                  }`}
                >
                  {isItemInCart ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-500 stroke-[3]" />
                      <span>Equipped</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3 w-3" />
                      <span>Attach</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}