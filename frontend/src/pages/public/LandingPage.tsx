import React from 'react';
import { Link } from 'react-router-dom';
import { Scissors, Clock, Award, Star } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section id="home" class="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block py-1 px-3 rounded-full bg-amber-100 text-amber-800 text-sm font-bold mb-6">
                ESTABLISHED 2024
              </span>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Elevate Your Style. <br/>
                <span className="text-[#1E3A5F]">Rule Your Look.</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg">
                Experience the gold standard of grooming. From classic tapers to modern fades, 
                our master barbers ensure you leave with the confidence of a king.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking" className="bg-[#1E3A5F] text-white px-8 py-4 rounded-xl font-bold text-center hover:bg-[#2a5285] transition-all shadow-lg shadow-blue-900/20">
                  Book Appointment
                </Link>
                <a href="#queue" className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-center hover:bg-slate-50 transition-all">
                  Join Live Queue
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl bg-slate-200 overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80" 
                  alt="Barber Shop" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-xl">
                  <Star className="size-6 text-amber-600 fill-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">4.9/5</p>
                  <p className="text-sm text-slate-500">Client Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Signature Services</h2>
            <p className="text-slate-600">Precision cuts and premium grooming for the modern gentleman.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'The Crown Cut', price: '$35', desc: 'Signature haircut, wash, and style.' },
              { title: 'Beard Sculpting', price: '$25', desc: 'Precision trim and hot towel finish.' },
              { title: 'The Royal Treatment', price: '$55', desc: 'Haircut + Beard + Facial massage.' }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#1E3A5F]">{service.price}</span>
                  <Link to="/booking" className="text-sm font-bold text-[#1E3A5F] hover:underline">Book Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;