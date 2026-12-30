import React from 'react';
import { softwareServicesData } from '../../data/harvidData';

export default function SoftwareServices() {
  return (
    <section id="software" className="py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <h2 className="display display-2">Websites and software too</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
            Not every problem needs an agent. We build the everyday things a business runs on, and
            make them ready for AI when you are.
          </p>
        </div>
        <dl className="lg:col-span-7 border-t border-line">
          {softwareServicesData.map((service) => (
            <div key={service.id} className="grid sm:grid-cols-[14rem_1fr] gap-x-8 gap-y-2 py-6 border-b border-line">
              <dt className="text-xl font-bold tracking-tight">{service.title}</dt>
              <dd className="leading-relaxed text-muted">{service.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
