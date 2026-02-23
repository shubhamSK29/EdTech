import React, { useMemo, useState } from 'react';
import { ResumeUpload } from '../components/ResumeUpload';
import { EmployabilityScore } from '../components/EmployabilityScore';
import { RecommendedRoles } from '../components/RecommendedRoles';
import { SkillsOverview } from '../components/SkillsOverview';
import { SkillGapAnalysis } from '../components/SkillGapAnalysis';
import { DemandChart } from '../components/DemandChart';
import { RoadmapView } from '../components/RoadmapView';
import { extractSkillsFromText, type ExtractedSkill } from '../data/skills';
import { computeAnalysis, type AnalysisResult } from '../lib/engine';
import { generateRoadmap, type Roadmap } from '../lib/roadmap';

export const IndexPage: React.FC = () => {
  const [resumeText, setResumeText] = useState<string>('');
  const [skills, setSkills] = useState<ExtractedSkill[]>([]);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);

  const handleResumeParsed = (text: string) => {
    setResumeText(text);
    const extracted = extractSkillsFromText(text);
    setSkills(extracted);

    const computed = computeAnalysis(extracted);
    setAnalysis(computed);

    const bestMatch = computed.roleMatches[0] ?? null;
    setRoadmap(generateRoadmap(bestMatch));
  };

  const score = analysis?.employabilityScore ?? 0;
  const bestMatch = analysis?.roleMatches[0] ?? null;

  const heroSubtitle = useMemo(() => {
    if (!skills.length) {
      return 'Upload your resume PDF to map your skills to real, in-demand tech roles and get a focused three-month learning plan.';
    }
    return 'Based on your current skills, we have identified the strongest role paths and the highest-impact gaps to close next.';
  }, [skills.length]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 text-slate-100">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-32 top-0 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-12 pt-8 md:px-6 lg:px-8">
        <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] text-slate-300 ring-1 ring-slate-700/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(34,197,94,0.35)]" />
              Live talent signal · Updated in real time from your resume
            </div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              SkillGap Navigator
            </h1>
            <p className="max-w-2xl text-sm text-slate-300">{heroSubtitle}</p>
          </div>
          <div className="mt-2 flex items-center gap-4 md:mt-0">
            <div className="rounded-xl bg-slate-900/80 px-4 py-3 text-right ring-1 ring-slate-700/80">
              <p className="text-[11px] text-slate-400">Resume tokens detected</p>
              <p className="text-lg font-semibold text-slate-50">
                {resumeText ? resumeText.split(/\s+/).filter(Boolean).length : 0}
              </p>
            </div>
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <ResumeUpload onResumeParsed={handleResumeParsed} />
            <EmployabilityScore score={score} />
            <SkillsOverview skills={skills} />
          </div>

          <div className="space-y-5">
            <RecommendedRoles matches={analysis?.roleMatches ?? []} />
            <SkillGapAnalysis bestMatch={bestMatch} />
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <DemandChart matches={analysis?.roleMatches ?? []} />
          <RoadmapView roadmap={roadmap} />
        </section>
      </div>
    </main>
  );
};

