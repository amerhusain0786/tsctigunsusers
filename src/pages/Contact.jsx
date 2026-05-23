import React, { useState } from 'react';
import { Shield, MessageSquare, Mail, MapPin } from 'lucide-react';

export default function Contact({ onBack }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate support ticket assignment
    const generatedId = `TAC-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generatedId);
    setFormSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-16">
      <button 
        type="button" 
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-amber-500 uppercase tracking-wider hover:text-amber-400 transition-colors"
      >
        ← Back to Vault HQ
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left Side: Contact Channels & Hub Coordinates */}
        <div className="lg:col-span-1 space-y-8">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight text-white mb-2">Support Desk</h1>
            <p className="text-neutral-500 text-xs leading-relaxed">
              Have alignment questions about a complex modular component swap? Our logistics and structural engineers are standing by.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-xl bg-neutral-900 border border-neutral-800/60">
              <MessageSquare className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white text-xs font-black uppercase tracking-wider">WhatsApp Helpline</h3>
                <p className="text-neutral-400 text-xs font-mono mt-0.5">+91 98765 43210</p>
                <p className="text-[10px] text-neutral-500 mt-1">Response window: 10:00 AM – 7:00 PM IST</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl bg-neutral-900 border border-neutral-800/60">
              <Mail className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white text-xs font-black uppercase tracking-wider">Secure Email Intake</h3>
                <p className="text-neutral-400 text-xs font-mono mt-0.5">hq@tacticsminiature.in</p>
                <p className="text-[10px] text-neutral-500 mt-1">General or enterprise B2B inquiries</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl bg-neutral-900 border border-neutral-800/60">
              <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white text-xs font-black uppercase tracking-wider">Command HQ</h3>
                <p className="text-neutral-400 text-xs mt-0.5 leading-relaxed">
                  Bengaluru Tech Hub,<br />
                  Karnataka, India — 560001
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Support Ticket Form */}
        <div className="lg:col-span-2 bg-neutral-900 border border-neutral-800/60 rounded-2xl p-6 md:p-8">
          {formSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10 text-amber-500 mb-2">
                <Shield className="h-6 w-6" />
              </div>
              <h2 className="text-lg font-black uppercase text-white tracking-wider">Ticket Successfully Logged</h2>
              <p className="text-neutral-400 text-xs max-w-sm mx-auto leading-relaxed">
                Your transmission has been queued. An operations assistant will reach out via phone or email link within 4 hours.
              </p>
              <div className="inline-block px-4 py-2 bg-neutral-950 border border-neutral-800 rounded text-xs font-mono text-amber-500 font-bold">
                Reference ID: {ticketId}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-sm font-black uppercase tracking-wider text-white border-b border-neutral-800 pb-3">
                File a Digital Transmission
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-wider text-neutral-400">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g., Arjun Mehta"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-black uppercase tracking-wider text-neutral-400">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="10-digit smartphone coordinate"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-wider text-neutral-400">Email Address (Optional)</label>
                <input 
                  type="email" 
                  placeholder="name@domain.com"
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-black uppercase tracking-wider text-neutral-400">Message / Issue Summary</label>
                <textarea 
                  required 
                  rows="4" 
                  placeholder="Describe your inquiry or logistics concern..."
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-neutral-950 text-xs font-black uppercase tracking-widest py-3 rounded-lg font-bold transition-colors shadow-lg shadow-amber-500/10"
              >
                Transmit Query Ticket
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}