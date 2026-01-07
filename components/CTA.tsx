import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="py-40 bg-white border-y border-gray-100">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-6xl md:text-8xl font-black mb-12 text-black leading-none uppercase tracking-tighter">
          OWN THE <span className="text-fuchsia-600">FUTURE.</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-500 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
          The next era of badminton is here. Join the elite community of players using SmashIQ today.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-12 py-6 bg-black text-white font-bold uppercase tracking-widest text-sm hover:bg-fuchsia-600">
            Request Early Access
          </button>
          <button className="px-12 py-6 bg-white border-2 border-black text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-50">
            Partner with Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;