import type { APIRoute } from 'astro';
import { buildCourseIndex, getProblems, type Course } from '../../../lib/problems';

export function getStaticPaths() {
  return [{ params: { course: 'calc1' } }, { params: { course: 'dm1' } }];
}

export const GET: APIRoute = async ({ params }) => {
  const course = params.course as Course;
  const problems = await getProblems(course);
  return new Response(JSON.stringify({ course, problems: buildCourseIndex(problems) }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
