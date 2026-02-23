import React from 'react';
import type { Roadmap } from '../lib/roadmap';

interface RoadmapViewProps {
  roadmap: Roadmap | null;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({ roadmap }) => {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            3-Month Roadmap
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Structured, time-boxed plan to move towards your best-matching role.
          </p>
        </div>
      </div>

      {!roadmap ? (
        <p className="text-xs text-slate-500">
          After analyzing your profile, we&apos;ll generate a focused three-month upskilling plan
          tailored to your top opportunity role.
        </p>
      ) : (
        <div className="mt-1 space-y-3">
          <p className="text-xs text-slate-300">
            Target role:{' '}
            <span className="font-semibold text-slate-50">{roadmap.targetRoleTitle}</span>
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {roadmap.items.map((item) => (
              <div
                key={item.month}
                className="flex flex-col gap-2 rounded-xl bg-slate-900/80 p-3 ring-1 ring-slate-700/80"
              >
                <span className="inline-flex w-max items-center rounded-full bg-brand-500/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-100 ring-1 ring-brand-500/40">
                  Month {item.month}
                </span>
                <p className="text-xs font-semibold text-slate-100">{item.focusArea}</p>
                <p className="text-[11px] text-slate-400">{item.description}</p>
                <ul className="mt-1 list-disc space-y-1 pl-4 text-[11px] text-slate-300">
                  {item.suggestedResources.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

