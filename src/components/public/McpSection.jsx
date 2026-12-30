import React from 'react';
import { mcpSystems } from '../../data/harvidData';

export default function McpSection() {
  const rows = mcpSystems.length;

  return (
    <section id="mcp" className="bg-brand text-white py-20 lg:py-28">
      <div className="wrap grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <h2 className="display display-2">Connect once. Any agent can use it.</h2>
          <p className="mt-6 text-lg leading-relaxed">
            MCP, the Model Context Protocol, is an open standard for connecting AI to real tools and
            data. We build MCP servers for the systems you already run.
          </p>
          <p className="mt-4 text-lg leading-relaxed">
            You decide what an agent can see and do. If you change AI models later, your
            connections stay.
          </p>
        </div>

        <div className="lg:col-span-7 grid sm:grid-cols-[9rem_1fr_minmax(0,15rem)] items-stretch">
          <div className="flex items-center">
            <div className="cut w-full bg-white text-[#171315] p-5">
              <p className="text-xl font-bold">AI agent</p>
              <p className="mt-1 text-sm">Plans and acts</p>
            </div>
          </div>

          <div className="relative h-16 sm:h-auto" aria-hidden="true">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden sm:block absolute inset-0 w-full h-full">
              {mcpSystems.map((system, idx) => (
                <polyline
                  key={system}
                  points={`0,50 50,50 100,${((idx + 0.5) / rows) * 100}`}
                  fill="none"
                  stroke="white"
                  strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                  className="flow"
                />
              ))}
            </svg>
            <span className="sm:hidden absolute left-1/2 inset-y-0 w-px bg-white" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#171315] px-4 py-2 text-lg font-bold">
              MCP
            </span>
          </div>

          <ul className="grid">
            {mcpSystems.map((system) => (
              <li key={system} className="py-1.5">
                <span className="block bg-brand-deep px-4 py-3 font-semibold">{system}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
