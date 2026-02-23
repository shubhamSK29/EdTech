import { JOB_ROLES, type JobRole } from '../data/jobs';
import type { ExtractedSkill } from '../data/skills';
import { clamp, percentage } from './utils';

export interface RoleMatch {
  role: JobRole;
  matchScore: number; // 0-100
  coverage: number; // 0-100 based on core skills present
  demandWeightedScore: number; // 0-100 factoring market demand
  matchedSkills: string[];
  missingSkills: string[];
}

export interface AnalysisResult {
  employabilityScore: number;
  roleMatches: RoleMatch[];
}

export function computeAnalysis(skills: ExtractedSkill[]): AnalysisResult {
  const userSkillIds = new Set(skills.map((s) => s.id));

  const roleMatches: RoleMatch[] = JOB_ROLES.map((role) => {
    const core = role.coreSkills;
    const matchedCore = core.filter((s) => userSkillIds.has(s));
    const missingCore = core.filter((s) => !userSkillIds.has(s));

    const coverage = percentage(matchedCore.length, core.length);

    // Simple scoring: 70% from core coverage, 30% from nice-to-have overlap.
    const niceToHaves = role.niceToHaveSkills;
    const matchedNice = niceToHaves.filter((s) => userSkillIds.has(s));
    const niceScore = percentage(matchedNice.length, niceToHaves.length);

    const rawScore = coverage * 0.7 + niceScore * 0.3;

    // Market demand weight: 1-5 -> 0.8x to 1.1x multiplier.
    const demandMultiplier = 0.7 + role.marketDemand * 0.1;
    const demandWeightedScore = clamp(rawScore * demandMultiplier, 0, 100);

    return {
      role,
      matchScore: clamp(rawScore, 0, 100),
      coverage: clamp(coverage, 0, 100),
      demandWeightedScore,
      matchedSkills: matchedCore,
      missingSkills: missingCore
    };
  });

  roleMatches.sort((a, b) => b.demandWeightedScore - a.demandWeightedScore);

  const topScores = roleMatches.slice(0, 5).map((r) => r.demandWeightedScore);
  const employabilityScore = topScores.length
    ? clamp(
        topScores.reduce((acc, s) => acc + s, 0) / topScores.length,
        0,
        100
      )
    : 0;

  return { employabilityScore, roleMatches };
}

