import React from 'react';

const ProductOverview: React.FC = () => {
  return (
    <section id="product" className="py-32 bg-white border-t border-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-fuchsia-600 font-bold tracking-widest uppercase mb-6 text-xs">Overview</h2>
        <h3 className="text-5xl md:text-7xl font-black mb-16 text-black uppercase tracking-tighter">THE INTELLIGENT CORE</h3>
        
        <div className="max-w-3xl mx-auto mb-24">
          <p className="text-xl md:text-2xl text-gray-600 font-medium leading-relaxed">
            SmashIQ isn't just a racquet. It's an ecosystem designed to turn your intuition into performance data.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {[
            {
              title: "FRAME",
              desc: "High-modulus graphite construction for maximum power and minimal vibration.",
              icon: "🏸"
            },
            {
              title: "INTELLIGENCE",
              desc: "Integrated neural processor for instantaneous shot analysis and tracking.",
              icon: "🧠"
            },
            {
              title: "CONNECTION",
              desc: "Seamlessly sync with your devices to review match scores and technical metrics.",
              icon: "⚡"
            }
          ].map((item, idx) => (
            <div key={idx} className="p-12 bg-gray-50 border border-transparent hover:border-fuchsia-100">
              <div className="text-4xl mb-8">{item.icon}</div>
              <h4 className="text-xl font-black mb-6 text-black uppercase tracking-tight">{item.title}</h4>
              <p className="text-gray-500 leading-relaxed text-sm font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductOverview;