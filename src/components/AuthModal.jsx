import React, { useState } from 'react';
import { X, Smartphone, ShieldCheck, KeyRound } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phoneNumber.length < 10) return alert('Please enter a valid 10-digit mobile number');
    
    setLoading(true);
    // Simulate API Network Latency for OTP Routing
    setTimeout(() => {
      setLoading(false);
      setStep('otp');
    }, 900);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    if (otp.length < 4) return alert('Enter valid code sent to your phone');

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onAuthSuccess(phoneNumber); // Pass verification token state up
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-sm rounded-2xl p-5 relative shadow-2xl">
        
        {/* Close Button Anchor */}
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors">
          <X className="h-4 w-4" />
        </button>

        <div className="text-center mb-6 mt-2">
          <span className="text-[10px] font-black tracking-widest text-amber-500 uppercase bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
            Secure Checkout Gateway
          </span>
          <h3 className="text-base font-black text-white uppercase mt-3 tracking-tight">
            {step === 'phone' ? 'Verify Mobile Number' : 'Enter Secure Token'}
          </h3>
          <p className="text-neutral-400 text-xs mt-1">
            {step === 'phone' 
              ? 'Required to verify delivery address & prevent spam COD shipments.' 
              : `Enter the 4-digit verification code sent to +91 ${phoneNumber}`}
          </p>
        </div>

        {step === 'phone' ? (
          /* STEP A: PHONE SUBMISSION SCREEN */
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div className="relative">
              <span className="absolute left-3 top-3.5 text-neutral-500 text-xs font-bold">+91</span>
              <input
                type="tel"
                maxLength="10"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 10-Digit Mobile No."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3.5 pl-12 pr-4 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-amber-500 font-bold tracking-wide"
              />
              <Smartphone className="absolute right-3 top-3.5 h-4 w-4 text-neutral-600" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-neutral-800 text-neutral-950 font-black uppercase py-3.5 rounded-xl text-xs tracking-widest transition-colors flex items-center justify-center"
            >
              {loading ? 'Routing Secure OTP...' : 'Send Verification OTP'}
            </button>
          </form>
        ) : (
          /* STEP B: OTP ENTER SCREEN */
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="relative">
              <input
                type="tel"
                maxLength="4"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="0 0 0 0"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-xl py-3.5 px-4 text-center text-sm text-white tracking-[1em] font-black placeholder-neutral-700 focus:outline-none focus:border-amber-500"
              />
              <KeyRound className="absolute right-4 top-3.5 h-4 w-4 text-neutral-600" />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-neutral-800 text-neutral-950 font-black uppercase py-3.5 rounded-xl text-xs tracking-widest transition-colors flex items-center justify-center"
            >
              {loading ? 'Verifying Lock...' : 'Confirm & Complete Order'}
            </button>

            <button 
              type="button" 
              onClick={() => setStep('phone')} 
              className="w-full text-center text-[10px] font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-400 mt-2 block"
            >
              Change Phone Number
            </button>
          </form>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[10px] text-neutral-500 mt-5 border-t border-neutral-800/60 pt-3">
          <ShieldCheck className="h-3.5 w-3.5 text-neutral-600" />
          <span>Verified via Firebase Encrypted Security Ecosystem</span>
        </div>

      </div>
    </div>
  );
}