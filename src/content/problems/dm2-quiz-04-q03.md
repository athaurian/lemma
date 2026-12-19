---
id: "dm2-quiz-04-q03"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Matematika Diskret 2 - Graphs"
paper_slug: "dm2-quiz-04"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 3)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 2)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: only the solution sheet is archived, so the statement is recovered from the text it restates on page 2."
  - "The official proof ends with a typo: the last term reads lambda(G) instead of kappa(G). It is kept verbatim with a Verification Note."
  - "Academic year and term are inferred from the printed date (Rabu, 24 Mei 2023) as 2022/2023 Even."
---

## Problem

3. Buktikan jika $G$ adalah sebuah graf sederhana, maka $\kappa(G) \le \lambda(G)$.

## Hint

Compare a smallest edge cut with a vertex cut. If every vertex on one side is adjacent to every vertex on the other, the cut has at least $n-1$ edges. Otherwise the endpoints of the cut edges on each side form a vertex cut no larger than the edge cut.

## Solution

Let $G$ be a connected simple graph with $n \ge 2$ vertices. If $G$ is disconnected or has one vertex, then $\kappa(G) = \lambda(G) = 0$ and the claim is true, so assume $G$ is connected. Let $C$ be a smallest edge cut and let $S$ be the vertex set of one component of $G - C$, with $S' = V(G) \setminus S$. Every edge between $S$ and $S'$ lies in $C$.

**Case 1: every vertex of $S$ is adjacent to every vertex of $S'$.** Then $C$ is exactly the set of edges between $S$ and $S'$, so $\lambda(G) = |S||S'|$. Since $(|S|-1)(|S'|-1) \ge 0$,

$$|S||S'| \ge |S| + |S'| - 1 = n - 1.$$

Always $\kappa(G) \le n-1$, because deleting all but one vertex always disconnects a graph or reduces it to one vertex, and $\kappa(K_n) = n-1$ by convention. Hence $\kappa(G) \le n-1 \le \lambda(G)$.

**Case 2: $x \in S$ and $y \in S'$ are non-adjacent.** Let

$$T = \{w \in S' : xw \in E(G)\} \cup \{u \in S \setminus \{x\} : u \text{ has a neighbor in } S'\}.$$

Every $x$-$y$ path meets $T$: it starts at $x$ and ends at $y$, so consider its first edge $uw$ with $u \in S$ and $w \in S'$. If $u = x$ then $w$ is a neighbor of $x$ in $S'$, and otherwise $u \in S \setminus \{x\}$ has a neighbor in $S'$. Also $x, y \notin T$, so $T$ is a vertex cut and

$$\kappa(G) \le |T|.$$

For each $w \in T \cap S'$ the edge $xw$ lies in $C$, and for each $u \in T \cap S$ one edge from $u$ to $S'$ lies in $C$. These $|T|$ edges are pairwise distinct, so

$$\lambda(G) = |C| \ge |T| \ge \kappa(G).$$

## Rubric Notes

Official solution, Solusi Kuis 4 pp. 2-3, verbatim (math in KaTeX):

Let $G$ be a graph with $n$ vertices; then $\kappa(G) \le n-1$. Let $C$ be a smallest edge cut, leaving a nonempty proper subset $S$ of the vertices of $G$ disconnected from the complementary set $S' = V - S$. If $x y$ is an edge of $G$ for every $x \in S$ and $y \in S'$, then the size of $C$ is $\lvert S \rvert \lvert S' \rvert$, which is at least $n-1$, so $\kappa(G) \le \lambda(G)$. Otherwise, let $x \in S$ and $y \in S'$ be nonadjacent vertices. Let $T$ consist of all neighbors of $x$ in $S'$ together with all vertices of $S - \{x\}$ with neighbors in $S'$. Then $T$ is a vertex cut, because it separates $x$ and $y$. Now look at the edges from $x$ to $T \cap S'$ and one edge from each vertex of $T \cap S$ to $S'$; this gives us $\lvert T \rvert$ distinct edges that lie in $C$, so $\lambda(G) = \lvert C \rvert \ge \lvert T \rvert \ge \lambda(G)$. <!-- docstyle:ignore PUNCT-SEMI -->

[Verification Note: the last term is a typo for $\kappa(G)$. Since $T$ is a vertex cut, $\lvert T \rvert \ge \kappa(G)$, and the chain proves $\lambda(G) \ge \kappa(G)$.]

The sheet adds: "(Source : Kenneth H Rosen - Discrete Mathematics and Its Applications, seventh edition-McGraw-Hill Higher Education (2012))".

The source prints no point weights.
