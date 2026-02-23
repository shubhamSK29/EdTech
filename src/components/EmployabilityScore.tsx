import React from 'react';
import { clamp } from '../lib/utils';

interface EmployabilityScoreProps {
  score: number;
}

export const EmployabilityScore: React.FC<EmployabilityScoreProps> = ({ score }) => {
  const safeScore = clamp(score, 0, 100);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="card flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Employability Score
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Weighted by role fit and current market demand.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-6">
        <div className="relative h-32 w-32">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 160 160">
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="rgba(30,64,175,0.5)"
              strokeWidth="10"
              fill="transparent"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke="url(#scoreGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              fill="transparent"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Score
            </span>
            <span className="mt-1 text-3xl font-semibold text-slate-50">
              {safeScore.toFixed(0)}
            </span>
            <span className="mt-1 text-[11px] text-slate-400">out of 100</span>
          </div>
        </div>
        <div className="flex-1 space-y-3 text-xs text-slate-300">
          <p>
            This score represents how strongly your current skill set aligns with in-demand tech
            roles in our library, factoring in both core and nice-to-have skills.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-900/70 px-3 py-2">
              <p className="text-[11px] text-slate-400">Profile strength</p>
              <p className="text-sm font-semibold text-emerald-300">
                {safeScore >= 75 ? 'Job ready' : safeScore >= 50 ? 'Emerging' : 'Early stage'}
              </p>
            </div>
            <div className="rounded-lg bg-slate-900/70 px-3 py-2">
              <p className="text-[11px] text-slate-400">Upskilling focus</p>
              <p className="text-sm font-semibold text-brand-200">
                {safeScore >= 75 ? 'Polish & interviews' : safeScore >= 50 ? 'Close top gaps' : 'Build core foundations'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

