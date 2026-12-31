import React from 'react';
import { teamData } from '../../data/harvidData';

export default function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface">
      <div className="wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="display display-2">Work directly with our team</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The people you speak to are the people responsible for your project.
          </p>
        </div>
        <ul className="lg:col-span-8 border-t border-line">
          {teamData.map((member) => (
            <li key={member.name} className="py-6 border-b border-line">
              <h3 className="text-2xl font-bold tracking-tight">{member.name}</h3>
              <p className="mt-1 font-semibold text-accent">
                {[member.role, member.focus].filter(Boolean).join(', ')}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
