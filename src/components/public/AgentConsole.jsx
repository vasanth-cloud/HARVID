import React, { useEffect, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { agentScenarios } from '../../data/harvidData';

const STEP_MS = 950;

function AgentRun({ scenario, onReplay }) {
  const total = scenario.steps.length;
  const [done, setDone] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 0
  );
  const [approved, setApproved] = useState(false);

  useEffect(() => {
    if (done >= total) return undefined;
    const timer = setTimeout(() => setDone(done + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [done, total]);

  return (
    <div className="flex flex-col min-h-[25rem]">
      <p className="text-lg leading-snug font-medium">{scenario.request}</p>

      <ol className="mt-5 border-t border-line">
        {scenario.steps.slice(0, done).map((step) => (
          <li key={step.tool} className="step-in flex gap-3 py-2.5 border-b border-line text-sm">
            <Check className="w-4 h-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <span className="font-semibold">{step.tool}</span>
              <span className="block text-muted">{step.text}</span>
            </span>
          </li>
        ))}
        {done < total && <li className="py-3 text-sm text-muted">Working…</li>}
      </ol>

      <div className="mt-auto pt-5" aria-live="polite">
        {done >= total && !approved && (
          <div className="step-in">
            <p className="font-semibold">{scenario.approval}</p>
            <button type="button" onClick={() => setApproved(true)} className="btn btn-brand mt-3 w-full">
              Approve
            </button>
          </div>
        )}
        {approved && (
          <div className="step-in flex items-start justify-between gap-4">
            <p className="font-semibold">{scenario.result}</p>
            <button
              type="button"
              onClick={onReplay}
              className="shrink-0 inline-flex items-center gap-2 min-h-11 text-sm text-muted hover:text-ink"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Replay
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AgentConsole() {
  const [scenario, setScenario] = useState(agentScenarios[0]);
  const [run, setRun] = useState(0);

  return (
    <div className="cut bg-surface">
      <div className="flex bg-raised" role="group" aria-label="Choose an example agent">
        {agentScenarios.map((item) => {
          const isActive = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => { setScenario(item); setRun(run + 1); }}
              className={`flex-1 min-h-12 px-3 text-sm font-semibold transition-colors focus-visible:-outline-offset-4 ${
                isActive ? 'bg-surface text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="p-5 sm:p-7">
        <AgentRun key={`${scenario.id}-${run}`} scenario={scenario} onReplay={() => setRun(run + 1)} />
        <p className="mt-5 text-xs text-muted">Example run with sample data</p>
      </div>
    </div>
  );
}
