import React from 'react';
import { ShieldAlert, Package, CheckCircle2 } from 'lucide-react';

export default function Account({ userProfile, onBack }) {
  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 pt-24 pb-16">
      {/* Missing Back Link Anchor added here */}
      <button 
        type="button" 
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-wider hover:text-amber-400 transition-colors"
      >
        ← Return to Showroom
      </button>

      <div className="bg-neutral-900 border border-neutral-800/60 rounded-2xl p-6 md:p-8 space-y-8">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white mb-1">Vault Inventory Tracking</h1>
          <p className="text-neutral-500 text-xs">
            Monitor processing cycles and logistics status allocations for your premium metal diecasts.
          </p>
        </div>

        {userProfile ? (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/40 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Collector Identity Profile</p>
                <p className="text-white text-sm font-bold mt-0.5">{userProfile.name}</p>
                <p className="text-neutral-400 font-mono text-xs mt-0.5">+91 {userProfile.phone}</p>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-500 font-bold uppercase tracking-wider text-[9px]">
                Authenticated Securely
              </span>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-wider text-white">Active Consignments</h3>
              <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800/80 space-y-4">
                <div className="flex justify-between items-start border-b border-neutral-900 pb-3">
                  <div>
                    <p className="text-xs font-mono font-bold text-amber-500">#TAC-9482103</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5">Dispatched via Pan-India Insured Cargo</p>
                  </div>
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">In Transit</span>
                </div>
                <div className="flex gap-3 text-xs text-neutral-400">
                  <Package className="h-4 w-4 text-amber-500 flex-shrink-0" />
                  <p>1x M416 Tactical Carbine Scale Replica (1:3 Metallic Diecast Spec)</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 rounded-xl bg-neutral-950/40 border border-dashed border-neutral-800/60 text-center space-y-3">
            <ShieldAlert className="h-8 w-8 text-neutral-600 mx-auto" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">No Active Profile Synced</h3>
            <p className="text-neutral-500 text-xs max-w-xs mx-auto leading-relaxed">
              Logistics entries and historic unboxing warranties are only viewable after secure token verification checkout pipelines.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}