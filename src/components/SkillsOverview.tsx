import React from 'react';
import type { ExtractedSkill } from '../data/skills';

interface SkillsOverviewProps {
  skills: ExtractedSkill[];
}

export const SkillsOverview: React.FC<SkillsOverviewProps> = ({ skills }) => {
  const hasSkills = skills.length > 0;

  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-[0.2em]">
            Detected Skills
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Parsed directly from your resume content.
          </p>
        </div>
        {hasSkills && (
          <span className="rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] text-slate-400 ring-1 ring-slate-700/80">
            {skills.length} skills
          </span>
        )}
      </div>

      {!hasSkills ? (
        <p className="text-xs text-slate-500">
          We&apos;ll automatically highlight your technical and soft skills after you upload your
          resume.
        </p>
      ) : (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span
              key={s.id}
              className={`pill ${
                s.category === 'frontend'
                  ? 'bg-sky-500/15 text-sky-100 border-sky-500/40'
                  : s.category === 'backend'
                  ? 'bg-emerald-500/15 text-emerald-100 border-emerald-500/40'
                  : s.category === 'data'
                  ? 'bg-violet-500/15 text-violet-100 border-violet-500/40'
                  : s.category === 'cloud'
                  ? 'bg-cyan-500/15 text-cyan-100 border-cyan-500/40'
                  : s.category === 'devops'
                  ? 'bg-amber-500/15 text-amber-100 border-amber-500/40'
                  : s.category === 'mobile'
                  ? 'bg-pink-500/15 text-pink-100 border-pink-500/40'
                  : s.category === 'product'
                  ? 'bg-indigo-500/15 text-indigo-100 border-indigo-500/40'
                  : 'bg-slate-700/70 text-slate-100 border-slate-500/60'
              }`}
            >
              <span>{s.label}</span>
              {s.occurrences > 1 && (
                <span className="rounded-full bg-black/30 px-1.5 py-0.5 text-[10px] text-slate-200">
                  ×{s.occurrences}
                </span>
              )}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

