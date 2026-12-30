import React from 'react';
import { caseStudiesData } from '../../data/harvidData';

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="display display-2 max-w-3xl">Systems we have built</h2>
        <div className="mt-12 border-t border-line">
          {caseStudiesData.map((study) => (
            <article key={study.id} className="grid lg:grid-cols-12 gap-x-10 gap-y-6 py-10 lg:py-12 border-b border-line">
              <div className="lg:col-span-5">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">{study.title}</h3>
                <p className="mt-3 text-muted">{study.clientCategory}</p>
                <p className="mt-6 text-lg font-semibold text-accent">{study.result}</p>
              </div>
              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-semibold">The problem</h4>
                  <p className="mt-2 leading-relaxed text-muted">{study.problem}</p>
                </div>
                <div>
                  <h4 className="font-semibold">What we built</h4>
                  <p className="mt-2 leading-relaxed text-muted">{study.solution}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
