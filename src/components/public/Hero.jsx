import React from 'react';
import { ArrowRight } from 'lucide-react';
import { companyDetails } from '../../data/harvidData';
import AgentConsole from './AgentConsole';

// Facets based on the HARVID emblem, used large as a backdrop
function EmblemBackdrop() {
  return (
    <svg
      viewBox="0 0 216 276"
      aria-hidden="true"
      className="hidden lg:block absolute -top-20 -right-[8vw] w-[54vw] h-auto pointer-events-none fill-brand"
    >
      <polygon points="3,4 41,38 41,190 48,197 48,236 3,196" />
      <polygon points="54,40 78,62 78,124 104,150 104,272 78,250 78,158 54,134" />
      <polygon points="162,96 162,130 138,156 138,248 112,272 112,146" />
      <polygon points="213,4 175,38 175,190 168,197 168,236 213,196" />
      <polygon points="136,64 162,40 162,84 136,108" />
    </svg>
  );
}

export default function Hero({ onOpenQuoteModal }) {
  return (
    <section id="hero" className="relative overflow-hidden">
      <EmblemBackdrop />
      <div className="wrap relative grid lg:grid-cols-12 gap-12 lg:gap-10 items-center pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-7">
          <h1 className="display display-1">
            We build AI agents that get work done.
          </h1>
          <p className="mt-7 max-w-[34rem] lg:max-w-[30rem] xl:max-w-[34rem] text-lg sm:text-xl leading-relaxed text-muted">
            HARVID builds agentic AI for businesses: agents that read, decide and act inside the
            tools you already use, with your team in control. We build the websites and software
            around them too.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={onOpenQuoteModal} className="btn btn-brand">
              Start a project
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <a
              href={companyDetails.contact.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <AgentConsole />
        </div>
      </div>
    </section>
  );
}
