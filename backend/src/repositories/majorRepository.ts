import prisma from "../lib/prisma";

export const DEFAULT_UNIVERSITY = "နည်းပညာတက္ကသိုလ်(မှော်ဘီ)";
export const DEFAULT_ACADEMIC_YEAR = "2025-2026";

export interface CutoffSummary {
  academicYear: string;
  university: string;
  cutoffMark: number;
  isOfficial: boolean;
  note: string | null;
}

export interface CutoffRange {
  min: number;
  max: number;
}

export async function getAllMajors() {
  return prisma.major.findMany({
    include: {
      cutoffs: {
        orderBy: { academicYear: "desc" },
      },
    },
    orderBy: { cutoffMark: "desc" },
  });
}

export type MajorWithCutoffs = Awaited<ReturnType<typeof getAllMajors>>[number];

export function formatMajorWithCutoffs(major: MajorWithCutoffs) {
  const cutoffHistory: CutoffSummary[] =
    major.cutoffs.length > 0
      ? major.cutoffs.map((c) => ({
          academicYear: c.academicYear,
          university: c.university,
          cutoffMark: c.cutoffMark,
          isOfficial: c.isOfficial,
          note: c.note,
        }))
      : [
          {
            academicYear: DEFAULT_ACADEMIC_YEAR,
            university: DEFAULT_UNIVERSITY,
            cutoffMark: major.cutoffMark,
            isOfficial: true,
            note: "ယခင်နှစ် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
          },
        ];

  const latestCutoff = cutoffHistory[0]!;
  const marks = cutoffHistory.map((c) => c.cutoffMark);
  const cutoffRange: CutoffRange = {
    min: Math.min(...marks),
    max: Math.max(...marks),
  };

  return {
    id: major.id,
    majorCode: major.majorCode,
    name: major.name,
    myanmarName: major.myanmarName,
    cutoffMark: latestCutoff.cutoffMark,
    category: major.category,
    description: major.description,
    topSkills: major.topSkills,
    seniorTips: major.seniorTips,
    activitiesPhotos: major.activitiesPhotos,
    careerRoadmap: major.careerRoadmap,
    latestCutoff,
    cutoffHistory,
    cutoffRange,
  };
}

export async function getAllFormattedMajors() {
  const majors = await getAllMajors();
  return majors.map(formatMajorWithCutoffs);
}
