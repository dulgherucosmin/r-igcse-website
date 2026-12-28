import type { Board } from "@/lib/drive";
import type { AssessmentTrack } from "@/lib/subject-assessments";


export interface SubjectLink {
  label: string;
  url: string;
  provider?: string;
}

export interface SubjectLinks {
  links?: SubjectLink[];
}

// helper function to get ID
export function getSubjectId(
  board: Board,
  track: AssessmentTrack,
  code: string
) {
  return `${board}-${track}-${code}`
    .toUpperCase()
    .replaceAll(" ", "-");
}

export const GLOBAL_LINKS: SubjectLink[] = [
  {
    label: "Cambridge International past papers",
    url: "https://www.cambridgeinternational.org/",
  },
];

export const SUBJECT_LINKS: Record<string, SubjectLinks> = {
  "CAIE-IGCSE-0620": {
    links: [
      {
        label: "Test Notes - Provider",
        url: "https://www.youtube.com/watch?v=vi5Og7Tca_Q",
        provider: "Test Provider",
      },
      {
        label: "Test Notes - Provider",
        url: "https://www.youtube.com/watch?v=vi5Og7Tca_Q",
        provider: "Test Provider",
      },
      {
        label: "Test Notes - Provider",
        url: "https://www.youtube.com/watch?v=vi5Og7Tca_Q",
        provider: "Test Provider",
      },
      {
        label: "Test Notes - Provider",
        url: "https://www.youtube.com/watch?v=vi5Og7Tca_Q",
        provider: "Test Provider",
      },
      {
        label: "Test Notes - Provider",
        url: "https://www.youtube.com/watch?v=vi5Og7Tca_Q",
        provider: "Test Provider",
      },
    ],
  },

  "EDEXCEL-IGCSE-4CH1": {
    links: [
      {
        label: "Yi MakesItEasy website",
        url: "...",
      },
      {
        label: "Yi MakesItEasy YouTube playlist",
        url: "...",
      },
    ],
  },
};