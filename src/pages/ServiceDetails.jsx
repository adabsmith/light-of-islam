import React from 'react';
import { useParams, Link } from 'react-router-dom';

const servicesData = {
  education: {
    title: "Islamic Education",
    icon: "fa-quran",
    image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    content: "We offer comprehensive Quranic studies, Tajweed classes, and Islamic history lessons. Our weekend school program serves over 200 children, providing them with a strong foundation in their faith.",
    schedule: "Weekends: 10:00 AM - 2:00 PM"
  },
  charity: {
    title: "Charity & Welfare",
    icon: "fa-hand-holding-heart",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    content: "Our Zakat and Sadaqah fund supports local families struggling with financial hardship. We operate a bi-weekly food bank and provide emergency financial assistance for housing and medical needs.",
    schedule: "Food Bank: Every 2nd Saturday"
  },
  youth: {
    title: "Counseling & Youth",
    icon: "fa-users",
    image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    content: "Our youth programs provide a safe space for teenagers to discuss challenges, find mentorship, and engage in recreational activities. We also offer confidential family and marriage counseling.",
    schedule: "Youth Night: Fridays 7:00 PM"
  }
};

const ServiceDetails = () => {
  const { id } = useParams();
  const service = servicesData[id] || servicesData.education;

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Header */}
      <div className="h-80 relative overflow-hidden">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-emerald-900/80 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white text-center">{service.title}</h1>
        </div>
        <Link to="/" className="absolute top-8 left-8 text-white/80 hover:text-white font-bold bg-black/20 px-4 py-2 rounded-full backdrop-blur-md">
          <i className="fas fa-arrow-left mr-2"></i> Home
        </Link>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-4xl">
        
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl -mt-24 relative z-10">
          <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center text-3xl text-white mb-6 shadow-lg">
            <i className={`fas ${service.icon}`}></i>
          </div>
          
          <h2 className="text-2xl font-bold text-emerald-950 mb-6">Program Overview</h2>
          <p className="text-slate-600 text-lg leading-relaxed mb-8">{service.content}</p>
          
          <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100 flex items-start gap-4">
            <i className="far fa-clock text-emerald-700 text-xl mt-1"></i>
            <div>
              <h3 className="font-bold text-emerald-900">Schedule</h3>
              <p className="text-emerald-700">{service.schedule}</p>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <Link to="/contact" className="px-8 py-3 bg-emerald-900 text-white rounded-full font-bold hover:bg-emerald-800 transition">Contact Us</Link>
            <Link to="/volunteer" className="px-8 py-3 border border-gray-200 rounded-full font-bold text-slate-700 hover:bg-gray-50 transition">Volunteer</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetails;