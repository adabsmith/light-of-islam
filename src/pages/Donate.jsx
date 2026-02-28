import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Donate = () => {
  const [amount, setAmount] = useState(50);
  const [frequency, setFrequency] = useState('one-time');

  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/" className="text-emerald-700 font-bold mb-8 inline-block hover:underline"><i className="fas fa-arrow-left mr-2"></i> Back to Home</Link>
        
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-emerald-950 mb-4">Support Our Mission</h1>
          <p className="text-slate-600 text-lg">Your generosity helps us maintain the mosque, support families in need, and educate the next generation.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8 md:p-12">
            {/* Frequency Toggle */}
            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 p-1 rounded-full inline-flex">
                <button 
                  onClick={() => setFrequency('one-time')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition ${frequency === 'one-time' ? 'bg-white shadow-md text-emerald-900' : 'text-gray-500 hover:text-emerald-900'}`}
                >
                  One Time
                </button>
                <button 
                  onClick={() => setFrequency('monthly')}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition ${frequency === 'monthly' ? 'bg-white shadow-md text-emerald-900' : 'text-gray-500 hover:text-emerald-900'}`}
                >
                  Monthly
                </button>
              </div>
            </div>

            {/* Amount Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[20, 50, 100, 250].map((val) => (
                <button 
                  key={val}
                  onClick={() => setAmount(val)}
                  className={`py-4 rounded-xl border-2 font-bold text-lg transition ${amount === val ? 'border-emerald-600 bg-emerald-50 text-emerald-900' : 'border-gray-200 hover:border-emerald-300 text-slate-600'}`}
                >
                  ${val}
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2">Or enter custom amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                <input 
                  type="number" 
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 font-bold text-slate-800"
                />
              </div>
            </div>

            <button className="w-full bg-emerald-900 text-white font-bold py-4 rounded-xl text-lg hover:bg-emerald-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Donate ${amount} {frequency === 'monthly' ? '/ month' : ''}
            </button>
            
            <p className="text-center text-xs text-gray-400 mt-6">
              <i className="fas fa-lock mr-1"></i> Secure payment powered by Stripe. All donations are tax-deductible.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;