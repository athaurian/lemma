import type { APIRoute } from "astro";
import { COURSE_IDS } from "../../../lib/courses";
import { buildCourseIndex, type Course, getProblems } from "../../../lib/problems";

export function getStaticPaths() {
  return COURSE_IDS.map((course) => ({ params: { course } }));
}

export const GET: APIRoute = async ({ params }) => {
  const course = params.course as Course;
  const problems = await getProblems(course);
  return new Response(JSON.stringify({ course, problems: buildCourseIndex(problems) }), {
    headers: { "Content-Type": "application/json" },
  });
};
