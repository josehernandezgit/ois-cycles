'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Wrench, Bike, Settings, Clock, ThumbsUp, Leaf, Star, Menu, X } from 'lucide-react';

const services = [
  { icon: Wrench, title: 'Bike Repairs', desc: 'Punctures, gear tuning, brake adjustments, and full services. No job too big or small.', highlight: false },
  { icon: Bike, title: 'Refurbished Bikes', desc: 'Quality refurbished bikes at affordable prices. The perfect alternative to buying new.', highlight: false },
  { icon: Settings, title: 'Upgrades & Mods', desc: 'Custom modifications, parts upgrades, and personalised builds to suit your riding style.', highlight: false },
];

const whyChoose = [
  { icon: Clock, title: 'Fast Turnaround', desc: 'Most repairs completed within 24–48 hours' },
  { icon: ThumbsUp, title: 'Affordable Pricing', desc: 'Quality service that won\'t break the bank' },
  { icon: MapPin, title: 'Local Service', desc: 'Friendly, community-focused support' },
  { icon: Leaf, title: 'Eco-Friendly', desc: 'Giving bikes a second life, reducing waste' },
];

const perfectFor = [
  'Commuters looking to cut fuel costs',
  'Delivery riders (Uber Eats / Just Eat)',
  'Students & everyday cyclists',
  'Anyone with an old or unused bike',
];

export default function OisCyclesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', message: '' });

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(formData.message || 'Hi, I\'d like to know more about your services.');
    window.open(`https://wa.me/447514112441?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-100 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Bike size={20} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-slate-900">Ois Cycles</span>
              <span className="hidden sm:block text-xs text-slate-400">Affordable Bikes · Reliable Repairs</span>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            {['Services', 'Why Us', 'Contact'].map(item => (
              <button key={item} onClick={() => document.getElementById(item.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' })} className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition">{item}</button>
            ))}
            <button onClick={scrollToContact} className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition">Get a Quote</button>
          </nav>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-6 py-4 space-y-3">
            {['Services', 'Why Us', 'Contact'].map(item => (
              <button key={item} onClick={() => { document.getElementById(item.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block w-full text-left text-sm font-medium text-slate-600 hover:text-emerald-600 transition py-2">{item}</button>
            ))}
            <button onClick={scrollToContact} className="w-full px-5 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition mt-2">Get a Quote</button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium mb-6">
                <Bike size={14} />
                Frodsham & Runcorn · Serving the Community
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
                🚲 Ois Cycles
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-3">
                Affordable Bikes, Reliable Repairs 🔧
              </p>
              <p className="text-base text-slate-500 leading-relaxed mb-8">
                Looking to save money on transport? Or got a bike sitting unused? Ois Cycles is here to help get you back on the road — affordably and sustainably.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button onClick={scrollToContact} className="px-6 py-3.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Get a Free Quote
                </button>
                <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })} className="px-6 py-3.5 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition">
                  Our Services
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-50 to-slate-100 rounded-3xl p-10 flex items-center justify-center min-h-80">
                <div className="text-center">
                  <div className="text-9xl mb-4">🚲</div>
                  <div className="flex items-center justify-center gap-4 text-slate-400">
                    <span className="flex items-center gap-1 text-sm"><Wrench size={14} /> Repairs</span>
                    <span>·</span>
                    <span className="flex items-center gap-1 text-sm"><Bike size={14} /> Sales</span>
                    <span>·</span>
                    <span className="flex items-center gap-1 text-sm"><Settings size={14} /> Upgrades</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-5 py-3 shadow-lg border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-xs font-bold text-emerald-700">{i}</div>
                    ))}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">50+ Bikes Saved</div>
                    <div className="text-xs text-slate-400">from the scrap heap</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">What We Do</h2>
            <p className="text-slate-500 max-w-lg mx-auto">From a quick puncture fix to a full service — we've got your back (and your bike).</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-7 border border-slate-200 hover:shadow-md transition">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-5">
                  <Icon size={22} className="text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section id="why-us" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Why Choose Ois Cycles?</h2>
              <p className="text-slate-500 mb-8">It's not just about fixing bikes — it's about making transport cheaper, greener, and more reliable for everyone.</p>
              <div className="grid sm:grid-cols-2 gap-5">
                {whyChoose.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-0.5">{title}</h4>
                      <p className="text-xs text-slate-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">♻️ Got an old or broken bike?</h3>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                We'll buy it! Don't let it gather dust — give it a second life and put some cash in your pocket.
              </p>
              <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                <Bike size={24} className="text-emerald-400" />
                <span className="text-sm font-medium">Sustainable transport for everyone</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="py-20 px-6 bg-emerald-600">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Perfect For</h2>
          <p className="text-emerald-100 mb-10">Who we're here to help</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {perfectFor.map((item) => (
              <div key={item} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 text-white">
                <div className="w-2 h-2 bg-emerald-300 rounded-full mb-3" />
                <p className="text-sm font-medium leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-16 px-6 bg-amber-50 border-y border-amber-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">🔥 Special Offers</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white rounded-2xl px-6 py-4 border border-amber-200 shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-sm">🎁</div>
              <span className="text-sm font-semibold text-slate-700">FREE check-up with every repair or purchase</span>
            </div>
            <div className="bg-white rounded-2xl px-6 py-4 border border-amber-200 shadow-sm flex items-center gap-3">
              <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center text-sm">🏷️</div>
              <span className="text-sm font-semibold text-slate-700">Discount for first-time customers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Get in Touch</h2>
            <p className="text-slate-500">Ready to get back on the road? Message us for a free quote.</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-5">
              <a href="https://wa.me/447514112441" target="_blank" className="flex items-center gap-4 p-5 bg-emerald-50 rounded-2xl hover:bg-emerald-100 transition group">
                <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">WhatsApp</div>
                  <div className="text-sm text-slate-500">+44 7514 112441</div>
                </div>
                <span className="ml-auto text-emerald-600 text-sm font-medium group-hover:underline">Message →</span>
              </a>
              <a href="mailto:oisin@oiscycles.co.uk" className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl hover:bg-slate-100 transition group">
                <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center">
                  <Mail size={22} className="text-white" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Email</div>
                  <div className="text-sm text-slate-500">oisin@oiscycles.co.uk</div>
                </div>
                <span className="ml-auto text-slate-400 text-sm group-hover:text-slate-600">→</span>
              </a>
              <div className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-slate-200 rounded-xl flex items-center justify-center">
                  <MapPin size={22} className="text-slate-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900">Location</div>
                  <div className="text-sm text-slate-500">Frodsham, Runcorn & Surrounding Areas</div>
                </div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="bg-slate-900 rounded-2xl p-8">
              <h3 className="text-lg font-semibold text-white mb-5">Send a Message</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Your name (optional)" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
                <textarea placeholder="Your message..." rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} className="w-full px-4 py-3 bg-white/10 border border-white/10 rounded-xl text-white placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none" />
                <button type="submit" className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition flex items-center justify-center gap-2">
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-10 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Bike size={16} className="text-white" />
            </div>
            <span className="font-semibold text-white">Ois Cycles</span>
          </div>
          <p className="text-sm text-center">© 2025 Ois Cycles — Affordable bikes, reliable repairs, greener transport.</p>
          <div className="flex items-center gap-1 text-sm">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="ml-1">Trusted by the community</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
