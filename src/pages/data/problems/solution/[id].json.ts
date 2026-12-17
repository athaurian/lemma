import type { APIRoute } from "astro";
import { cachedPayloads } from "../../../../lib/payload-cache";
import { getProblems, type Problem, renderedPayloads } from "../../../../lib/problems";

export async function getStaticPaths() {
  const problems = await getProblems();
  return problems.map((problem) => ({ params: { id: problem.data.id }, props: { problem } }));
}

export const GET: APIRoute = async ({ props }) => {
  const problem = (props as { problem: Problem }).problem;
  const { solution } = await cachedPayloads(problem, () => renderedPayloads(problem));
  return new Response(solution, {
    headers: { "Content-Type": "application/json" },
  });
};
