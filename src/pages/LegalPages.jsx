import React from 'react';

function LegalLayout({ title, children, onBack }) {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 pt-24 pb-16">
      <button 
        type="button" 
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-wider hover:text-amber-400 transition-colors"
      >
        ← Back to Vault HQ
      </button>
      <h1 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight mb-2 border-b border-neutral-800 pb-4">
        {title}
      </h1>
      <div className="prose prose-invert prose-xs max-w-none text-neutral-400 leading-relaxed space-y-6 pt-4 text-[13px]">
        {children}
      </div>
    </div>
  );
}

export function PrivacyPolicy({ onBack }) {
  return (
    <LegalLayout title="Privacy Protocols" onBack={onBack}>
      <p className="text-neutral-500 italic">Last Updated: May 2026</p>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">1. Data Cryptography & Information Collection</h2>
        <p>At Tactics Miniature, we collect transactional information including shipping addresses, verified phone coordinates via secure SMS protocols, and transaction logs strictly to fulfill your die-cast procurement orders. Your communication details are encrypted in transit and are never shared with external tracking aggregators.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">2. Authentication Log Framework</h2>
        <p>Our infrastructure deploys one-time session signatures to verify user access records. No long-term password indices are preserved directly within our accessible databanks, shielding your user record from malicious exploits.</p>
      </section>
    </LegalLayout>
  );
}

export function TermsOfDeployment({ onBack }) {
  return (
    <LegalLayout title="Terms of Deployment" onBack={onBack}>
      <p className="text-neutral-500 italic">Last Updated: May 2026</p>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">1. Scale Replica Status</h2>
        <p>By interacting with this deployment infrastructure, you explicitly acknowledge that all items offered are entirely non-functional 1:3 or 1:4 scaled display die-cast models. They contain non-removable barrel blocks, solid zinc metal assemblies, and completely static internal systems unable to accommodate chemical propulsion or actual firing systems.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">2. Regional Procurement Commitments</h2>
        <p>Collectors must be of verified legal standing within their respective regional jurisdiction block. Orders flagged with incomplete shipping parameters or addresses violating safety guidelines are subject to immediate administrative cancellation.</p>
      </section>
    </LegalLayout>
  );
}

export function RefundFramework({ onBack }) {
  return (
    <LegalLayout title="Refund & Logistics Framework" onBack={onBack}>
      <p className="text-neutral-500 italic">Last Updated: May 2026</p>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">1. Inspection Window</h2>
        <p>Given the intricate die-cast assemblies and movable components integrated into our premium series miniatures, we extend a strict 48-hour post-delivery opening window. In the rare event of transit damage to alignment parts, collectors must provide unboxing footage to secure immediate replacement dispatch loops.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-sm font-black text-white uppercase tracking-wider">2. COD Adjustments</h2>
        <p>Cash on Delivery packages require delivery confirmation before physical hand-off. Once custom seals are broken by the collector, items cannot be returned unless verified mechanical failure is substantiated through the central Support desk.</p>
      </section>
    </LegalLayout>
  );
}