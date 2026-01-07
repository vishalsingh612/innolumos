import React from 'react';

const targets = [
  {
    role: "PLAYERS",
    desc: "Gain the technological edge needed to dominate the competition.",
    benefit: "ELITE"
  },
  {
    role: "COACHES",
    desc: "Guide your athletes with undeniable technical precision.",
    benefit: "DATA"
  },
  {
    role: "ACADEMIES",
    desc: "Attract world-class talent with integrated smart facilities.",
    benefit: "TECH"
  },
  {
    role: "CLUBS",
    desc: "Modernize the membership experience with high-tech tools.",
    benefit: "GROWTH"
  }
];

const Audience: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-black uppercase tracking-tighter">BUILT FOR BEST.</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium">Scalable intelligence for every level.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {targets.map((target, idx) => (
            <div key={idx} className="bg-gray-50 p-10 border border-transparent hover:border-fuchsia-200">
              <div className="text-fuchsia-600 font-bold text-[10px] tracking-widest uppercase mb-6">{target.benefit}</div>
              <h4 className="text-2xl font-black mb-6 text-black uppercase tracking-tight">{target.role}</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-10">{target.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-32 text-center border-t border-gray-100 pt-32">
          <h3 className="text-xl font-bold mb-16 text-gray-300 uppercase tracking-[0.5em]">WHERE AI MEET SPORTS</h3>
          <div className="flex flex-wrap justify-center gap-12">
            {[
              "DATA DRIVEN",
              "INTELLIGENT",
              "PRECISION"
            ].map((text, idx) => (
              <span key={idx} className="text-3xl font-black text-black uppercase tracking-tighter">{text}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Audience;