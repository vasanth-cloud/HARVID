import React from 'react';
import { aiServicesData } from '../../data/harvidData';

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-surface">
      <div className="wrap">
        <h2 className="display display-2 max-w-3xl">Agentic AI, built for your business</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          A chatbot answers. An agent does the job. This is the work we focus on.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-12 gap-4">
          {aiServicesData.map((service, idx) => (
            <article
              key={service.id}
              className={`cut flex flex-col p-7 sm:p-9 ${spans[idx]} ${
                idx === 0 ? 'bg-ink text-bg' : 'bg-raised'
              }`}
            >
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{service.title}</h3>
              <p className={`mt-4 mb-8 max-w-lg leading-relaxed ${idx === 0 ? 'opacity-80' : 'text-muted'}`}>
                {service.desc}
              </p>
              <p className="mt-auto pr-6 font-semibold leading-snug">{service.example}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
