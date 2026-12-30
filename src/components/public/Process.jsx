import React from 'react';
import { processSteps } from '../../data/harvidData';

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-surface">
      <div className="wrap">
        <h2 className="display display-2 max-w-3xl">Start small, then trust it with more</h2>
        <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {processSteps.map((step, idx) => (
            <li key={step.title} className="border-t-4 border-brand pt-5">
              <h3 className="text-xl font-bold tracking-tight">{idx + 1}. {step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
