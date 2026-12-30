import React from 'react';
import { teamData } from '../../data/harvidData';

export default function AboutUs() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface">
      <div className="wrap grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <h2 className="display display-2">Work directly with the founders</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            The people you speak to are the people responsible for your project.
          </p>
        </div>
        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
          {teamData.map((member) => (
            <article key={member.name}>
              <img
                src={member.avatar}
                alt={member.name}
                loading="lazy"
                className="cut w-full aspect-[4/5] object-cover object-top bg-white"
              />
              <h3 className="mt-5 text-2xl font-bold tracking-tight">{member.name}</h3>
              <p className="mt-1 font-semibold text-accent">{member.role}, {member.focus}</p>
              <p className="mt-3 leading-relaxed text-muted">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
