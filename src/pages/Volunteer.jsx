import React from 'react';
import { Link } from 'react-router-dom';

const Volunteer = () => {
  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <div className="container mx-auto px-6 max-w-2xl">
        <Link to="/" className="text-emerald-700 font-bold mb-8 inline-block hover:underline"><i className="fas fa-arrow-left mr-2"></i> Back to Home</Link>
        
        <div className="text-center mb-10">
          <span className="text-gold-600 font-bold tracking-widest uppercase text-xs">Join Us</span>
          <h1 className="font-serif text-4xl font-bold text-emerald-950 mt-2 mb-4">Become a Volunteer</h1>
          <p className="text-slate-600">Give back to your community by sharing your time and skills.</p>
        </div>

        <form className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
              <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500" placeholder="Ali" />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
              <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500" placeholder="Smith" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500" placeholder="ali@example.com" />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Area of Interest</label>
            <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 text-slate-600">
              <option>Event Coordination</option>
              <option>Teaching / Education</option>
              <option>Food Bank & Charity</option>
              <option>Cleaning & Maintenance</option>
              <option>Youth Mentorship</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Message (Optional)</label>
            <textarea className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-emerald-500 h-32" placeholder="Tell us about your skills..."></textarea>
          </div>

          <button className="w-full bg-gold-500 text-emerald-950 font-bold py-4 rounded-xl hover:bg-gold-400 transition shadow-lg">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default Volunteer;