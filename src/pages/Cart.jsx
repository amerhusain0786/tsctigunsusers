import React, { useState } from 'react';
import { Trash2, ShieldCheck, ShoppingBag, ArrowRight } from 'lucide-react';

export default function Cart({ cartItems, onRemoveItem, onNavigateHome, onCheckoutTrigger, userProfile }) {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  
  // Local Address Form State Object
  const [formData, setFormData] = useState({
    name: userProfile?.name || '',
    phone: userProfile?.phone || '',
    street: '',
    pincode: '',
    cityState: ''
  });

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);
  const total = subtotal;

  const handleFormSubmission = (e) => {
    e.preventDefault();
    
    // Strict Mandatory Field Audit Validation
    if (!formData.name || !formData.phone || !formData.street || !formData.pincode || !formData.cityState) {
      alert('Please fill out all mandatory delivery destination fields.');
      return;
    }
    
    if (formData.phone.length < 10) {
      alert('Please input a valid 10-digit communication contact number.');
      return;
    }

    // Forward clean parameters up to the state Router handler
    onCheckoutTrigger({
      address: formData,
      paymentMethod: paymentMethod,
      amount: total
    });
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center animate-fadeIn">
        <div className="bg-neutral-900 border border-neutral-800 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="h-6 w-6 text-neutral-500" />
        </div>
        <h2 className="text-xl font-black text-white uppercase tracking-tight">Your Cart is Empty</h2>
        <p className="text-neutral-400 text-xs mt-2 max-w-xs mx-auto">
          Add some premium scale miniature collectibles to your tactical locker to get started.
        </p>
        <button onClick={onNavigateHome} className="mt-6 w-full bg-amber-500 text-neutral-950 font-black text-xs uppercase tracking-widest py-3 rounded-xl active:scale-98 transition-transform">
          Browse Replicas
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 animate-fadeIn pb-24">
      <h1 className="text-2xl font-black text-white uppercase tracking-tight mb-6">Tactical Locker (Cart)</h1>

      <form onSubmit={handleFormSubmission}>
        {/* Item Cards Loop */}
        <div className="space-y-4 mb-8">
          {cartItems.map((item, index) => (
            <div key={index} className="bg-neutral-900 border border-neutral-800/80 rounded-xl p-3 flex gap-3 items-center">
              <div className="h-16 w-16 bg-neutral-950 rounded-lg overflow-hidden flex-shrink-0 border border-neutral-800">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-90" />
              </div>
              <div className="flex-grow">
                <span className="text-[9px] text-neutral-500 font-bold uppercase tracking-wider">{item.scale}</span>
                <h3 className="text-xs font-bold text-white uppercase tracking-tight line-clamp-1">{item.name}</h3>
                <span className="text-sm font-black text-amber-500 block mt-0.5">₹{item.price.toLocaleString('en-IN')}</span>
              </div>
              <button type="button" onClick={() => onRemoveItem(index)} className="p-2 text-neutral-500 active:text-red-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Mandatory Address Forms */}
        <section className="bg-neutral-900 border border-neutral-800/80 rounded-xl p-4 mb-6">
          <h3 className="text-xs font-black text-white uppercase tracking-wider mb-4 border-b border-neutral-800 pb-2">Mandatory Delivery Details</h3>
          <div className="space-y-3">
            <input 
              type="text" 
              required
              placeholder="Full Name *" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500" 
            />
            <input 
              type="tel" 
              maxLength="10"
              required
              placeholder="10-Digit Mobile Number *" 
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500" 
            />
            <input 
              type="text" 
              required
              placeholder="Flat, House no., Apartment Street Address *" 
              value={formData.street}
              onChange={(e) => setFormData({...formData, street: e.target.value})}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500" 
            />
            <div className="grid grid-cols-2 gap-2">
              <input 
                type="text" 
                maxLength="6"
                required
                placeholder="Pincode *" 
                value={formData.pincode}
                onChange={(e) => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '')})}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500" 
              />
              <input 
                type="text" 
                required
                placeholder="City, State *" 
                value={formData.cityState}
                onChange={(e) => setFormData({...formData, cityState: e.target.value})}
                className="w-full bg-neutral-950 border border-neutral-800 rounded-lg p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500" 
              />
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="bg-neutral-900 border border-neutral-800/80 rounded-xl p-4 mb-6">
          <h3 className="text-xs font-black text-white uppercase tracking-wider mb-3 border-b border-neutral-800 pb-2">Select Payment Method</h3>
          <div className="space-y-2">
            <label className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'upi' ? 'bg-amber-500/5 border-amber-500' : 'bg-neutral-950 border-neutral-800'}`}>
              <div className="flex items-center gap-2.5">
                <input type="radio" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-amber-500" />
                <span className="text-xs font-bold text-white">Instant UPI (GPay/PhonePe/Paytm)</span>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-1.5 py-0.5 rounded">Extra ₹50 Off</span>
            </label>
            <label className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${paymentMethod === 'cod' ? 'bg-amber-500/5 border-amber-500' : 'bg-neutral-950 border-neutral-800'}`}>
              <div className="flex items-center gap-2.5">
                <input type="radio" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-amber-500" />
                <span className="text-xs font-bold text-white">Cash On Delivery (COD)</span>
              </div>
            </label>
          </div>
        </section>

        {/* Summary Block Footer */}
        <div className="bg-neutral-900 border border-neutral-800/80 rounded-xl p-4 mb-6 text-xs text-neutral-400 space-y-2">
          <div className="flex justify-between"><span>Subtotal Items</span><span className="text-white">₹{subtotal.toLocaleString('en-IN')}</span></div>
          <div className="flex justify-between border-t border-neutral-800 pt-2 text-sm font-black text-white">
            <span>Amount Payable</span>
            <span className="text-amber-500">₹{total.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-950 font-black uppercase py-4 rounded-xl text-xs tracking-widest transition-all shadow-xl flex items-center justify-center gap-2 active:scale-98">
          Proceed To Checkout Securely
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}