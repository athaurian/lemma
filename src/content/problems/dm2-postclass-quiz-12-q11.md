---
id: "dm2-postclass-quiz-12-q11"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-b"
question_number: 4
question_label: "4B"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 4)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the problem. The Problem section recovers that statement."
  - "Tipe A, B and C are printed together on one sheet, so each variant is filed as its own problem (paper slugs -a, -b, -c)."
  - "Academic year and term inferred from the printed date (Kamis, 21 Mei 2026) as 2025/2026 Even."
  - "The relation list is scrambled by the text layer (subscripts are detached), so it was reconstructed from the span positions and cross-checked against the rubric part-a drawing."
  - "The rubric part-a answer is a drawing, redrawn here as TikZ from the same edge set."
  - "The rubric prints the perfect matching with the edge (A4, B2), but A4 is adjacent to B3 and B4 only. The matching in the Solution is a corrected one."
---

## Problem

Sebuah startup memiliki 4 programmer $A_i$ untuk $i = 1, 2, 3, 4$ dan 4 proyek $B_j$ untuk $j = 1, 2, 3, 4$ dengan hubungan kecocokan keahlian programmer dan proyek antara lain $A_1$ dengan $B_1$ dan $B_3$, $A_2$ dengan $B_2$ dan $B_4$, $A_3$ dengan $B_1$ dan $B_2$, sedangkan $A_4$ dengan $B_3$ dan $B_4$.

a. Gambarkan graf bipartite dari permasalahan tersebut.

b. Tentukan maximum matching.

c. Jika ada, tentukan perfect matching.

## Hint

Model the data as a bipartite graph with programmers on one side and projects on the other. A matching pairs vertices with no shared endpoint, and a perfect matching covers every vertex on both sides.

## Solution

Let $A = \{A_1, A_2, A_3, A_4\}$ and $B = \{B_1, B_2, B_3, B_4\}$, with an edge $A_iB_j$ whenever programmer $i$ is qualified for project $j$.

**a.** The bipartite graph has edge set

$$E = \{(A_1, B_1), (A_1, B_3), (A_2, B_2), (A_2, B_4), (A_3, B_1), (A_3, B_2), (A_4, B_3), (A_4, B_4)\},$$

drawn as

![Bipartite graph with programmers A1 to A4 on top and projects B1 to B4 below, edges A1-B1, A1-B3, A2-B2, A2-B4, A3-B1, A3-B2, A4-B3, A4-B4](/diagrams/dm2-postclass-quiz-12-q11-fig1.svg)

**b.** A maximum matching is

$$M = \{(A_1, B_3), (A_2, B_2), (A_3, B_1), (A_4, B_4)\}.$$

It has 4 edges, and no matching can be larger than 4 because there are only 4 programmers.

**c.** Yes. The matching $M$ covers all 8 vertices, so it is a perfect matching. Another perfect matching is $\{(A_1, B_1), (A_2, B_4), (A_3, B_2), (A_4, B_3)\}$.

## Rubric Notes

Official solution, verbatim (math in KaTeX).

a. (drawing of the bipartite graph, reproduced above as a TikZ redraw)

b. Salah satu maximum matching adalah $M = \{(A_1, B_3), (A_2, B_4), (A_3, B_1), (A_4, B_2)\}$

c. Matching pada jawaban soal b yaitu $M = \{(A_1, B_3), (A_2, B_4), (A_3, B_1), (A_4, B_2)\}$ merupakan salah satu perfect matching.

[Verification Note: the printed $M$ is not a matching of the drawn graph, because $(A_4, B_2)$ is not an edge: $A_4$ is compatible only with $B_3$ and $B_4$. The rest of $M$ is valid. Corrected perfect matchings are $\{(A_1, B_3), (A_2, B_2), (A_3, B_1), (A_4, B_4)\}$ and $\{(A_1, B_1), (A_2, B_4), (A_3, B_2), (A_4, B_3)\}$, both confirmed by brute force.]

Re-checked with Python: the maximum matching size is 4, and both corrected matchings above are perfect.
