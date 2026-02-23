import React from 'react';
import type { RoleMatch } from '../lib/engine';

interface RecommendedRolesProps {
  matches: RoleMatch[];
}

const DEMAND_LABEL: Record<number, string> = {
  1: 'Low',
  2: 'Moderate',
  3: 'Healthy',
  4: 'High',
  5: 'Very High'
};

export const RecommendedRoles: React.FC<RecommendedRolesProps> = ({ matches }) => {
  const top = matches.slice(0, 3);

  return (
    <div className="card flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Recommended Roles
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Top matches ranked by skill fit × market demand.
          </p>
        </div>
      </div>

      {top.length === 0 ? (
        <p className="text-xs text-slate-500">
          Upload your resume to see tailored role recommendations based on your skills.
        </p>
      ) : (
        <div className="mt-1 space-y-3">
          {top.map((m, idx) => (
            <div
              key={m.role.id}
              className="flex items-start gap-3 rounded-xl bg-slate-900/80 px-3 py-3 ring-1 ring-slate-700/70"
            >
              <div className="mt-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-500/20 text-[11px] font-semibold text-brand-200 ring-1 ring-brand-500/40">
                #{idx + 1}
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-50">{m.role.title}</p>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-slate-500">
                      {m.role.level.toUpperCase()} · {m.role.focus.join(' / ').toUpperCase()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-slate-400">Median salary</p>
                    <p className="text-sm font-semibold text-emerald-300">
                      {m.role.currency} {m.role.medianSalary.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px]">
                  <span className="pill-strong">
                    Fit score
                    <span className="text-xs font-semibold text-brand-100">
                      {m.matchScore.toFixed(0)}%
                    </span>
                  </span>
                  <span className="pill">
                    Core coverage
                    <span className="text-xs font-semibold text-slate-100">
                      {m.coverage.toFixed(0)}%
                    </span>
                  </span>
                  <span className="pill">
                    Market demand
                    <span className="text-[11px] font-semibold text-amber-300">
                      {DEMAND_LABEL[m.role.marketDemand]} · {m.role.marketDemand}/5
                    </span>
                  </span>
                </div>
                {m.missingSkills.length > 0 && (
                  <p className="text-[11px] text-slate-400">
                    Key gaps:{' '}
                    <span className="text-slate-200">
                      {m.missingSkills.slice(0, 3).join(', ')}
                      {m.missingSkills.length > 3 && ' + more'}
                    </span>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

