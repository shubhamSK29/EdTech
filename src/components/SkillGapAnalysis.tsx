import React from 'react';
import type { RoleMatch } from '../lib/engine';

interface SkillGapAnalysisProps {
  bestMatch: RoleMatch | null;
}

export const SkillGapAnalysis: React.FC<SkillGapAnalysisProps> = ({ bestMatch }) => {
  if (!bestMatch) {
    return (
      <div className="card">
        <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
          Skill Gap Analysis
        </h2>
        <p className="mt-2 text-xs text-slate-500">
          Once we detect your skills, we&apos;ll show the highest impact gaps to close for your
          strongest-matching role.
        </p>
      </div>
    );
  }

  const topGaps = bestMatch.missingSkills.slice(0, 6);

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Skill Gap Analysis
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Highest leverage skills to unlock the{' '}
            <span className="font-semibold text-slate-200">{bestMatch.role.title}</span> path.
          </p>
        </div>
      </div>

      {topGaps.length === 0 ? (
        <p className="text-xs text-emerald-300">
          You already meet the core skill requirements for this role. Focus on deepening expertise
          and showcasing strong portfolio projects.
        </p>
      ) : (
        <div className="mt-1 space-y-2 text-xs text-slate-300">
          {topGaps.map((skill) => (
            <div
              key={skill}
              className="flex items-center justify-between rounded-lg bg-slate-900/80 px-3 py-2 ring-1 ring-slate-700/80"
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium text-slate-50">
                  {skill.replace(/_/g, ' ')}
                </span>
                <span className="text-[11px] text-slate-400">
                  Core requirement for {bestMatch.role.title}
                </span>
              </div>
              <span className="rounded-full bg-brand-500/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-100 ring-1 ring-brand-500/40">
                High impact
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

