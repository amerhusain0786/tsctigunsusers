import React from 'react';
import { HelpCircle } from 'lucide-react';

export default function FAQ({ onBack }) {
  const faqData = [
    {
      q: "Are these scaled miniatures legal to own throughout India?",
      a: "Yes, 100%. All items offered on our platform are completely solid, non-firing scaled metal desk models with closed-off display barrels. They possess no striking pins, moving ammunition feeds, or gas propulsion channels, falling safely outside the regulatory remits of the Indian Arms Act."
    },
    {
      q: "What is the physical size and assembly weight of your scale series?",
      a: "Our collection is structured around a precision 1:3 scale metrics system. Most replicas span between 25cm to 30cm in structural length and are forged using heavyweight zinc alloy compositions, bringing individual product weights to around 250g to 400g."
    },
    {
      q: "How does Cash on Delivery (COD) verification operate?",
      a: "To protect distribution loads, processing an order on Cash on Delivery queues triggers an automated secure confirmation mechanism. Packages are then safely boxed inside tamper-evident containers and routed through our priority insured courier networks across India."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 pt-24 pb-16">
      <button 
        type="button" 
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-wider hover:text-amber-400 transition-colors"
      >
        ← Back to Vault HQ
      </button>

      <div className="space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="h-6 w-6 text-amber-500" />
            Knowledge Base & FAQ
          </h1>
          <p className="text-neutral-500 text-xs mt-1">
            Essential operational and legal alignment questions solved regarding our scale collection.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          {faqData.map((item, index) => (
            <div key={index} className="p-5 rounded-xl bg-neutral-900 border border-neutral-800/60 space-y-2">
              <h3 className="text-white text-xs font-black uppercase tracking-wider flex items-start gap-2">
                <span className="text-amber-500 font-mono">Q{index + 1}.</span> {item.q}
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed pl-6">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}