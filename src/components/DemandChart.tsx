import React from 'react';
import type { RoleMatch } from '../lib/engine';

interface DemandChartProps {
  matches: RoleMatch[];
}

export const DemandChart: React.FC<DemandChartProps> = ({ matches }) => {
  const top = matches.slice(0, 5);
  const maxScore = top.reduce((max, m) => Math.max(max, m.demandWeightedScore), 0) || 100;

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Market Demand
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Demand-weighted fit across your top matching roles.
          </p>
        </div>
      </div>

      {top.length === 0 ? (
        <p className="text-xs text-slate-500">
          We&apos;ll show a demand-weighted bar chart for your best-matching roles after analyzing
          your resume.
        </p>
      ) : (
        <div className="mt-1 space-y-2">
          {top.map((m) => {
            const width = (m.demandWeightedScore / maxScore) * 100;
            return (
              <div key={m.role.id} className="space-y-1">
                <div className="flex items-baseline justify-between text-[11px]">
                  <span className="truncate text-slate-300">{m.role.title}</span>
                  <span className="text-slate-400">
                    {m.demandWeightedScore.toFixed(0)}
                    <span className="text-slate-500"> / 100</span>
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-900/80">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-brand-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(34,211,238,0.7)] transition-all duration-700 ease-out"
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

