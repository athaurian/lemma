import type { APIRoute } from "astro";
import { COURSE_IDS } from "../../lib/courses";
import { formatCount } from "../../lib/plural";
import { getProblems } from "../../lib/problems";

// Shields.io feed for the README badges. Values are display strings so the
// badges carry thousands separators, and the total counts the whole corpus
// even if a course were missing from the registry.
export const GET: APIRoute = async () => {
  const problems = await getProblems();
  const counts: Record<string, string> = {};
  for (const course of COURSE_IDS) {
    counts[course] = formatCount(
      problems.filter((problem) => problem.data.course === course).length,
    );
  }
  counts.total = formatCount(problems.length);
  return new Response(JSON.stringify(counts), {
    headers: { "Content-Type": "application/json" },
  });
};
