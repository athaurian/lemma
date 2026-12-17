import type { APIRoute } from "astro";
import { getProblems, type Problem, problemPayload } from "../../../lib/problems";

export async function getStaticPaths() {
  const problems = await getProblems();
  return problems.map((problem) => ({ params: { id: problem.data.id }, props: { problem } }));
}

export const GET: APIRoute = async ({ props }) => {
  const problem = (props as { problem: Problem }).problem;
  const { solution: _solution, ...summary } = await problemPayload(problem);
  return new Response(JSON.stringify(summary), {
    headers: { "Content-Type": "application/json" },
  });
};
