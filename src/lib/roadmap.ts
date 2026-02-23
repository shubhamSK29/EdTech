import type { RoleMatch } from './engine';

export interface RoadmapItem {
  month: 1 | 2 | 3;
  focusArea: string;
  description: string;
  suggestedResources: string[];
}

export interface Roadmap {
  targetRoleTitle: string;
  items: RoadmapItem[];
}

export function generateRoadmap(bestMatch: RoleMatch | null): Roadmap | null {
  if (!bestMatch) return null;

  const { role, missingSkills } = bestMatch;
  const topGaps = missingSkills.slice(0, 6);

  const chunk = (arr: string[], size: number) => {
    const result: string[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  const [month1Gaps = [], month2Gaps = [], month3Gaps = []] = chunk(topGaps, 2);

  const skillLabel = (id: string) => id.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  const items: RoadmapItem[] = [];

  if (month1Gaps.length) {
    items.push({
      month: 1,
      focusArea: 'Foundations & Core Gaps',
      description:
        'Build solid understanding of the highest impact missing skills for this role with hands-on exercises.',
      suggestedResources: month1Gaps.map(
        (id) => `Intro course + 2 small projects in ${skillLabel(id)}`
      )
    });
  }

  if (month2Gaps.length) {
    items.push({
      month: 2,
      focusArea: 'Applied Projects & Portfolio',
      description:
        'Apply your new skills to end-to-end projects that resemble real work scenarios for this role.',
      suggestedResources: month2Gaps.map(
        (id) => `Build 1 real-world style project using ${skillLabel(id)}`
      )
    });
  }

  if (month3Gaps.length || items.length === 0) {
    items.push({
      month: 3,
      focusArea: 'Interview Readiness & Depth',
      description:
        'Consolidate knowledge, practice explaining trade-offs, and prepare for interviews and take-home tasks.',
      suggestedResources:
        month3Gaps.length > 0
          ? month3Gaps.map(
              (id) => `Deep-dive practice + interview questions for ${skillLabel(id)}`
            )
          : ['Mock interviews', 'Refine portfolio projects', 'Targeted interview question practice']
    });
  }

  return {
    targetRoleTitle: role.title,
    items
  };
}

