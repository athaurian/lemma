import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { Course } from "./courses";

declare const process: { env: Record<string, string | undefined> };

export interface SiteTopic {
  slug: string;
  title: string;
  order: number;
  count: number;
  hasRoadmap: boolean;
}

export interface SitePaperProblem {
  id: string;
  label: string;
  questionNumber: number;
  course: Course;
  type: string;
  year: string;
  term: string;
  difficulty: number;
}

export interface SitePaper {
  slug: string;
  course: Course;
  title: string;
  academicYear: string;
  term: string;
  type: string;
  points: number | null;
  problems: SitePaperProblem[];
}

export interface SiteProblem {
  id: string;
  label: string;
  questionNumber: number;
  paperSlug: string;
  paperTitle: string;
  type: string;
  year: string;
  term: string;
  topics: string[];
  difficulty: number;
  duplicate: boolean;
}

export interface SiteCourse {
  course: Course;
  total: number;
  years: string[];
  topics: SiteTopic[];
  papers: SitePaper[];
  problems: SiteProblem[];
}

export interface SiteData {
  counts: Record<Course, number>;
  total: number;
  courses: Record<Course, SiteCourse>;
}

function dataRoot(): string {
  return process.env.LEMMA_SUBSET === "1" ? ".cache/site-data-subset" : ".cache/site-data";
}

let cached: SiteData | undefined;

export function getSiteData(): SiteData {
  if (cached) return cached;
  const file = join(dataRoot(), "site.json");
  if (!existsSync(file)) {
    throw new Error(`Missing ${file}. Run bun run build:data before the UI build.`);
  }
  cached = JSON.parse(readFileSync(file, "utf8")) as SiteData;
  return cached;
}

export function findPaper(slug: string): SitePaper | undefined {
  for (const course of Object.values(getSiteData().courses)) {
    const paper = course.papers.find((item) => item.slug === slug);
    if (paper) return paper;
  }
  return undefined;
}
