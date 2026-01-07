import React from 'react';

const steps = [
  {
    number: "01",
    title: "PLAY",
    desc: "Use SmashIQ like any professional racquet. The sensors are built-in and invisible."
  },
  {
    number: "02",
    title: "CAPTURE",
    desc: "Sensors record acceleration, rotation, and impact metrics with incredible precision."
  },
  {
    number: "03",
    title: "ANALYZE",
    desc: "Our AI breaks down every shot, finding patterns and identifying growth areas."
  },
  {
    number: "04",
    title: "EVOLVE",
    desc: "Use the insights to optimize your technique and dominate the court."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black mb-6 text-black uppercase tracking-tighter">THE PROCESS</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto font-medium">Simple steps to court mastery.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto mb-10">
                <span className="font-black text-2xl">{step.number}</span>
              </div>
              <h4 className="text-xl font-black mb-6 text-black uppercase tracking-tight">{step.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;