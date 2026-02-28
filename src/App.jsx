import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useParams } from 'react-router-dom';

// --- API & Utility Functions ---
const fetchPrayerTimes = async () => {
  try {
    const res = await fetch('https://api.aladhan.com/v1/timingsByCity?city=Milton&country=Canada&method=2');
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error("Failed to fetch prayer times:", error);
    return null;
  }
};

const calculateNextPrayer = (timings) => {
  if (!timings) return null;
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  const prayers = [
    { name: 'Fajr', time: timings.Fajr },
    { name: 'Dhuhr', time: timings.Dhuhr },
    { name: 'Asr', time: timings.Asr },
    { name: 'Maghrib', time: timings.Maghrib },
    { name: 'Isha', time: timings.Isha }
  ];

  for (let prayer of prayers) {
    const [hours, minutes] = prayer.time.split(':').map(Number);
    const prayerMinutes = hours * 60 + minutes;
    if (prayerMinutes > currentMinutes) {
      return { ...prayer, dateObj: new Date(now.setHours(hours, minutes, 0, 0)) };
    }
  }
  
  const [fajrHours, fajrMinutes] = timings.Fajr.split(':').map(Number);
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  return { name: 'Fajr', time: timings.Fajr, dateObj: new Date(tomorrow.setHours(fajrHours, fajrMinutes, 0, 0)) };
};

// --- DATA: Gallery Images ---
const galleryItems = [
  { id: 1, category: 'Events', size: 'large', title: 'Eid Gathering', img: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 2, category: 'Community', size: 'small', title: 'Food Drive', img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 3, category: 'Youth', size: 'small', title: 'Youth Camp', img: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
  { id: 4, category: 'Events', size: 'wide', title: 'Friday Prayers', img: 'https://images.unsplash.com/photo-1596627689945-a5e2f7881c3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 5, category: 'Community', size: 'small', title: 'Charity Run', img: 'https://images.unsplash.com/photo-1544376798-89aa6b82c6cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
];

// --- SUB-COMPONENTS ---

const HeroSection = ({ nextPrayer, countdown }) => (
  <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="https://images.unsplash.com/photo-1542816417-0983c9c9ad53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Mosque Interior" className="w-full h-full object-cover object-center scale-110 animate-[float_20s_ease-in-out_infinite] transform" />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/80 via-emerald-900/60 to-emerald-950/90"></div>
    </div>
    <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center mt-16">
      <div className="text-white space-y-8 text-center lg:text-left">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold-500/30 bg-gold-500/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
          <span className="text-xs font-bold text-gold-400 tracking-widest uppercase">Community & Faith</span>
        </div>
        
        {/* FIXED: "Hearts" is now solid gold with no shadow */}
        <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight">
          <span className="text-shadow-lg">Illuminating</span> <br /> 
          <span className="text-gold-500 pb-2 inline-block">Hearts</span> 
          <span className="text-shadow-lg"> & Minds</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light">Building a vibrant community rooted in knowledge, compassion, and service.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a href="#services" className="px-8 py-4 bg-white text-emerald-900 rounded-full font-bold hover:bg-gray-100 transition shadow-lg transform hover:-translate-y-1">Explore Services</a>
        </div>
      </div>
      <div className="hidden lg:block">
        <div className="glass-dark p-8 rounded-3xl text-white transform rotate-2 hover:rotate-0 transition duration-500 hover:shadow-2xl hover:shadow-gold-500/20 max-w-md mx-auto border border-gold-500/20">
          <div className="flex justify-between items-start mb-8">
            <div><p className="text-gray-400 text-sm font-medium uppercase tracking-widest">Next Prayer</p><h3 className="text-4xl font-serif font-bold text-gold-400 mt-2">{nextPrayer?.name || 'Loading...'}</h3></div>
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-gold-400 animate-pulse"><i className="far fa-clock text-xl"></i></div>
          </div>
          <div className="text-center mb-8">
            <div className="text-5xl font-mono font-bold tracking-wider text-white">{countdown || '--:--:--'}</div>
            <p className="text-sm text-emerald-200 mt-2">Time Remaining</p>
          </div>
          <button className="w-full mt-6 py-3 rounded-xl bg-gold-600 hover:bg-gold-500 text-white font-bold transition shadow-lg">View Full Schedule</button>
        </div>
      </div>
    </div>
  </section>
);

const PrayerStripSection = ({ prayerData }) => {
  const timings = prayerData?.timings || {};
  const prayers = [
    { name: 'Fajr', time: timings.Fajr },
    { name: 'Sunrise', time: timings.Sunrise, isFaded: true },
    { name: 'Dhuhr', time: timings.Dhuhr },
    { name: 'Asr', time: timings.Asr },
    { name: 'Maghrib', time: timings.Maghrib },
    { name: 'Isha', time: timings.Isha }
  ];
  return (
    <section className="relative -mt-10 z-20 container mx-auto px-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 lg:p-8 flex flex-col lg:flex-row justify-between items-center gap-6 border border-gray-100">
        <div className="flex items-center gap-4 border-r border-gray-100 pr-6 w-full lg:w-auto">
          <div className="text-emerald-900 text-center">
            <span className="block text-xs font-bold uppercase text-gray-400">Today</span>
            <span className="block text-2xl font-serif font-bold">{new Date().getDate()}</span>
          </div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 w-full">
          {prayers.map((p) => (
            <div key={p.name} className={`text-center p-3 rounded-xl transition ${p.isFaded ? 'opacity-50' : 'hover:bg-emerald-50 cursor-default group'}`}>
              <p className="text-xs font-bold text-gray-400 mb-1 group-hover:text-emerald-600">{p.name}</p>
              <p className="font-bold text-slate-800 text-lg">{p.time || '--:--'}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => (
  <section id="services" className="py-24 bg-pattern relative">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16 reveal">
        <span className="text-gold-600 font-bold tracking-widest uppercase text-xs">Our Contributions</span>
        <h2 className="font-serif text-4xl lg:text-5xl font-bold text-emerald-950 mt-4 mb-6">Serving Our Community</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { id: 'education', title: "Islamic Education", icon: "fa-quran", desc: "Comprehensive Quranic studies.", color: "bg-emerald-900" },
          { id: 'charity', title: "Charity & Welfare", icon: "fa-hand-holding-heart", desc: "Food banks and Zakat.", color: "bg-gold-600" },
          { id: 'youth', title: "Counseling & Youth", icon: "fa-users", desc: "Youth mentorship and counseling.", color: "bg-slate-800" }
        ].map((s, i) => (
          <div key={i} className="group bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 reveal">
            <div className={`w-14 h-14 ${s.color} text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg`}>
              <i className={`fas ${s.icon}`}></i>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3 font-serif">{s.title}</h3>
            <p className="text-slate-600 mb-6">{s.desc}</p>
            <Link to={`/services/${s.id}`} className="inline-flex items-center font-bold text-sm text-emerald-700 hover:text-gold-600 transition">
              Learn More <i className="fas fa-long-arrow-alt-right ml-2"></i>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const LecturesSection = () => (
  <section id="lectures" className="py-24 bg-emerald-950 text-white relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12">
        <div className="reveal">
          <span className="text-gold-500 font-bold tracking-widest uppercase text-xs flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div> Latest Content</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-4">Knowledge Hub</h2>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 group relative rounded-3xl overflow-hidden aspect-video shadow-2xl reveal">
          <img src="https://images.unsplash.com/photo-1596627689945-a5e2f7881c3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" alt="Main Lecture" className="w-full h-full object-cover transition duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
            <span className="bg-gold-600 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full w-fit mb-3">Featured</span>
            <h3 className="text-3xl font-serif font-bold mb-2">The Importance of Unity</h3>
            <p className="text-gray-300 line-clamp-2 mb-6 max-w-lg">Join Sheikh Abdullah in this profound discussion on how community strength is built through compassion.</p>
            <button className="flex items-center gap-3 text-white font-bold group-hover:text-gold-400 transition">
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center group-hover:bg-gold-600 group-hover:text-black transition duration-300">
                <i className="fas fa-play ml-1"></i>
              </div>
              Watch Now
            </button>
          </div>
        </div>

        <div className="space-y-4 flex flex-col justify-between h-full">
          {[
            { img: "1519817650390-64a93db51149", category: "Tafseer", title: "Reflections on Surah Al-Kahf" },
            { img: "1585036156171-384164a8c675", category: "Youth", title: "Navigating Modern Challenges" },
            { img: "1595964267194-90ac09051e98", category: "History", title: "The Golden Age of Islam" }
          ].map((item, i) => (
            <div key={i} className="bg-white/5 hover:bg-white/10 p-4 rounded-2xl flex gap-4 transition cursor-pointer group border border-white/5 reveal">
              <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0 relative">
                <img src={`https://images.unsplash.com/photo-${item.img}?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition"><i className="fas fa-play text-xs"></i></div>
              </div>
              <div>
                <span className="text-xs text-gold-500 font-bold uppercase">{item.category}</span>
                <h4 className="font-bold font-serif text-lg leading-tight mt-1 mb-2 group-hover:text-gold-400 transition">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const GallerySection = () => {
  const [filter, setFilter] = useState('All');
  const filteredItems = filter === 'All' ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-12 reveal">
          <span className="text-gold-600 font-bold tracking-widest uppercase text-xs">Our Moments</span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-emerald-950 mt-4 mb-8">Life at the Center</h2>
          
          <div className="flex flex-wrap gap-2 justify-center">
            {['All', 'Events', 'Community', 'Youth'].map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all duration-300 ${filter === cat ? 'bg-emerald-900 text-white shadow-lg transform -translate-y-1' : 'bg-white text-slate-600 hover:bg-emerald-50 border border-gray-100'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={`group relative rounded-[2rem] overflow-hidden cursor-pointer shadow-lg reveal ${item.size === 'large' ? 'col-span-2 row-span-2' : item.size === 'wide' ? 'col-span-2 row-span-1' : 'col-span-1 row-span-1'}`}
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-6">
                <span className="text-gold-400 text-xs font-bold uppercase">{item.category}</span>
                <h3 className="text-white font-serif text-xl font-bold">{item.title}</h3>
              </div>
            </div>
          ))}
          <div className="col-span-1 row-span-1 group relative rounded-[2rem] overflow-hidden cursor-pointer shadow-lg reveal bg-emerald-900 flex items-center justify-center text-center p-4">
            <div className="group-hover:scale-105 transition">
              <h3 className="text-gold-400 font-serif text-4xl font-bold mb-2">25+</h3>
              <p className="text-emerald-100 text-sm font-medium">Years of Community Service</p>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-12">
          <button className="bg-white border border-gray-200 text-slate-800 px-8 py-3 rounded-full font-bold shadow-sm hover:shadow-lg hover:bg-emerald-50 hover:text-emerald-900 transition transform hover:-translate-y-1">
            Load More Memories
          </button>
        </div>
      </div>
    </section>
  );
};

const DonationCTA = () => (
  <section className="relative py-24 bg-emerald-900 overflow-hidden text-center">
    <div className="relative z-10 container mx-auto px-6">
      <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6 reveal">Invest in Your Akhirah</h2>
      <div className="flex flex-col sm:flex-row justify-center gap-6 reveal">
        <Link to="/donate" className="bg-gold-500 hover:bg-gold-400 text-emerald-950 font-bold text-lg py-4 px-10 rounded-full shadow-2xl transition duration-300">
          Donate Now <i className="fas fa-heart ml-2"></i>
        </Link>
        <Link to="/volunteer" className="bg-transparent border-2 border-emerald-400 text-emerald-100 hover:bg-emerald-800 hover:text-white font-bold text-lg py-4 px-10 rounded-full transition duration-300">
          Volunteer
        </Link>
      </div>
    </div>
  </section>
);

// --- PAGES ---

const Home = () => {
  const [prayerData, setPrayerData] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState('');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  useEffect(() => {
    const initData = async () => {
      const data = await fetchPrayerTimes();
      if (data) {
        setPrayerData(data);
        setNextPrayer(calculateNextPrayer(data.timings));
      }
    };
    initData();
  }, []);

  useEffect(() => {
    if (!nextPrayer) return;
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = nextPrayer.dateObj.getTime() - now;
      if (distance < 0) { setNextPrayer(calculateNextPrayer(prayerData?.timings)); return; }
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);
      setCountdown(`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(interval);
  }, [nextPrayer, prayerData]);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) el.classList.add('active');
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <HeroSection nextPrayer={nextPrayer} countdown={countdown} />
      <PrayerStripSection prayerData={prayerData} />
      <ServicesSection />
      <LecturesSection />
      <GallerySection />
      <DonationCTA />
    </>
  );
};

const Donate = () => {
  const [amount, setAmount] = useState(50);
  const [frequency, setFrequency] = useState('one-time');
  useEffect(() => window.scrollTo(0, 0), []);

  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link to="/" className="text-emerald-700 font-bold mb-8 inline-block hover:underline"><i className="fas fa-arrow-left mr-2"></i> Back to Home</Link>
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 text-center">
          <h1 className="font-serif text-4xl font-bold text-emerald-950 mb-4">Support Our Mission</h1>
          <div className="flex justify-center mb-8 gap-4">
             <button onClick={() => setFrequency('one-time')} className={`px-6 py-2 rounded-full font-bold ${frequency === 'one-time' ? 'bg-emerald-100 text-emerald-900' : 'bg-gray-100 text-gray-500'}`}>One Time</button>
             <button onClick={() => setFrequency('monthly')} className={`px-6 py-2 rounded-full font-bold ${frequency === 'monthly' ? 'bg-emerald-100 text-emerald-900' : 'bg-gray-100 text-gray-500'}`}>Monthly</button>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-8">
             {[20, 50, 100, 250].map(v => <button key={v} onClick={() => setAmount(v)} className={`py-4 border-2 rounded-xl font-bold ${amount === v ? 'border-emerald-600 bg-emerald-50' : 'border-gray-200'}`}>${v}</button>)}
          </div>
          <button className="w-full bg-emerald-900 text-white font-bold py-4 rounded-xl">Donate ${amount}</button>
        </div>
      </div>
    </div>
  );
};

const Volunteer = () => {
  useEffect(() => window.scrollTo(0, 0), []);
  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <div className="container mx-auto px-6 max-w-2xl">
        <Link to="/" className="text-emerald-700 font-bold mb-8 inline-block hover:underline"><i className="fas fa-arrow-left mr-2"></i> Back to Home</Link>
        <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <h1 className="font-serif text-3xl font-bold text-emerald-950 mb-6">Volunteer Application</h1>
          <form className="space-y-4">
            <input type="text" placeholder="Full Name" className="w-full p-3 border rounded-xl" />
            <input type="email" placeholder="Email" className="w-full p-3 border rounded-xl" />
            <textarea placeholder="How can you help?" className="w-full p-3 border rounded-xl h-32"></textarea>
            <button className="w-full bg-gold-500 text-emerald-950 font-bold py-3 rounded-xl">Submit</button>
          </form>
        </div>
      </div>
    </div>
  );
};

const ServiceDetails = () => {
  const { id } = useParams();
  useEffect(() => window.scrollTo(0, 0), []);

  const servicesData = {
    education: { title: "Islamic Education", icon: "fa-quran", image: "https://images.unsplash.com/photo-1585036156171-384164a8c675?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80", content: "Comprehensive Quranic studies and Tajweed.", schedule: "Weekends: 10:00 AM" },
    charity: { title: "Charity & Welfare", icon: "fa-hand-holding-heart", image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80", content: "Zakat distribution and food banks.", schedule: "Bi-weekly" },
    youth: { title: "Counseling & Youth", icon: "fa-users", image: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80", content: "Youth mentorship and counseling.", schedule: "Fridays 7:00 PM" }
  };
  const service = servicesData[id] || servicesData.education;

  return (
    <div className="pt-24 pb-12 min-h-screen bg-cream">
      <div className="container mx-auto px-6 max-w-4xl">
        {/* Back Button positioned correctly below navbar */}
        <Link to="/#services" className="text-emerald-700 font-bold mb-8 inline-block hover:underline">
          <i className="fas fa-arrow-left mr-2"></i> Back to Services
        </Link>
        
        {/* Content Card with Header Image Inside */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="h-64 md:h-80 relative">
            <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-emerald-900/60 flex items-center justify-center">
              <h1 className="text-3xl md:text-5xl font-serif font-bold text-white text-center px-4">{service.title}</h1>
            </div>
          </div>
          
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-emerald-950 mb-6">Program Overview</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">{service.content}</p>
            <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
              <div className="flex items-center gap-3 mb-2">
                 <i className="far fa-clock text-emerald-700 text-xl"></i>
                 <h3 className="font-bold text-emerald-900 text-lg">Schedule</h3>
              </div>
              <p className="text-emerald-700 pl-8">{service.schedule}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SHARED LAYOUT COMPONENTS ---

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink = ({ to, label }) => {
    const isHome = location.pathname === '/';
    if (to.startsWith('#')) {
      return <a href={isHome ? to : `/${to}`} className="text-sm font-semibold text-slate-600 hover:text-emerald-800 transition relative group">{label}<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-800 transition-all duration-300 group-hover:w-full"></span></a>;
    }
    return <Link to={to} className="text-sm font-semibold text-slate-600 hover:text-emerald-800 transition relative group">{label}<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-800 transition-all duration-300 group-hover:w-full"></span></Link>;
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 top-0 ${isScrolled ? 'py-2' : 'py-4'}`}>
      <div className="container mx-auto px-6">
        <div className={`rounded-full px-6 py-3 flex justify-between items-center shadow-lg transition-colors duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md border border-white/20' : 'bg-white/90 glass'}`}>
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 text-gold-500 flex items-center justify-center text-xl group-hover:bg-gold-600 group-hover:text-white transition duration-300"><img src='./src/assets/logo.png'></img></div>
            <div><span className="block font-serif font-bold text-xl text-emerald-900 leading-none tracking-tight">Light of Islam</span><span className="text-[0.65rem] text-gold-600 font-bold tracking-[0.2em] uppercase">Canada</span></div>
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/" label="Home" />
            <NavLink to="#services" label="Services" />
            <NavLink to="#gallery" label="Gallery" />
            <NavLink to="/volunteer" label="Volunteer" />
          </div>
          <div className="hidden lg:block"><Link to="/donate" className="relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-bold text-white transition-all duration-300 bg-emerald-900 rounded-full group hover:bg-emerald-800"><span className="relative flex items-center gap-2 text-sm uppercase tracking-wide">Donate <i className="fas fa-heart text-gold-500"></i></span></Link></div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-emerald-900 text-2xl"><i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i></button>
        </div>
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-2 glass rounded-2xl p-4 absolute left-4 right-4 shadow-xl border-t border-white/50 origin-top animate-fade-in-up">
            <div className="flex flex-col space-y-4 text-center">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-slate-700 font-medium">Home</Link>
              <Link to="/volunteer" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-slate-700 font-medium">Volunteer</Link>
              <Link to="/donate" onClick={() => setIsMobileMenuOpen(false)} className="py-3 bg-emerald-900 text-white rounded-xl font-bold">Donate Now</Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-emerald-950 text-white pt-20 pb-10 border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-gold-600 rounded-full flex items-center justify-center text-emerald-950"><i className="fas fa-mosque"></i></div>
            <span className="font-serif font-bold text-2xl">Light of Islam Canada</span>
          </div>
          <p className="text-emerald-200/60 leading-relaxed max-w-sm mb-8">A beacon of peace, learning, and spiritual growth. Dedicated to serving humanity through the timeless principles of Islam.</p>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6 text-gold-500">Quick Links</h4>
          <ul className="space-y-4 text-emerald-200/60"><li><Link to="/volunteer" className="hover:text-white transition">Volunteer</Link></li><li><Link to="/donate" className="hover:text-white transition">Donate</Link></li></ul>
        </div>
        <div>
          <h4 className="font-bold text-lg mb-6 text-gold-500">Stay Connected</h4>
          <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Email address" className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gold-500" /><button type="submit" className="bg-white text-emerald-950 font-bold py-3 rounded-lg hover:bg-gray-100">Subscribe</button></form>
        </div>
      </div>
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-emerald-200/40"><p>&copy; {new Date().getFullYear()} Light of Islam Canada. All rights reserved.</p></div>
    </div>
  </footer>
);

// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <Router>
      <div className="bg-cream font-sans text-slate-800 antialiased overflow-x-hidden scroll-smooth">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/donate" element={<Donate />} />
            <Route path="/volunteer" element={<Volunteer />} />
            <Route path="/services/:id" element={<ServiceDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}