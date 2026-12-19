---
id: "dm2-postclass-quiz-12-q10"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-a"
question_number: 4
question_label: "4A"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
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
---

## Problem

Sebuah klub basket memiliki 4 pemain $P_i$ untuk $i = 1, 2, 3, 4$ dan 4 pelatih $T_j$ untuk $j = 1, 2, 3, 4$ dengan hubungan kecocokan pemain dan pelatih antara lain $P_1$ dengan $T_1$ dan $T_2$, $P_2$ dengan $T_2$ dan $T_3$, $P_3$ dengan $T_1$ dan $T_4$, sedangkan $P_4$ dengan $T_3$ dan $T_4$.

a. Gambarkan graf bipartite dari permasalahan tersebut.

b. Tentukan maximum matching.

c. Jika ada, tentukan perfect matching.

## Hint

Model the data as a bipartite graph with players on one side and coaches on the other. A matching pairs vertices with no shared endpoint, and a perfect matching covers every vertex on both sides.

## Solution

Let $P = \{P_1, P_2, P_3, P_4\}$ and $T = \{T_1, T_2, T_3, T_4\}$, with an edge $P_iT_j$ whenever player $i$ and coach $j$ are compatible.

**a.** The bipartite graph has edge set

$$E = \{(P_1, T_1), (P_1, T_2), (P_2, T_2), (P_2, T_3), (P_3, T_1), (P_3, T_4), (P_4, T_3), (P_4, T_4)\},$$

drawn as

![Bipartite graph with players P1 to P4 on top and coaches T1 to T4 below, edges P1-T1, P1-T2, P2-T2, P2-T3, P3-T1, P3-T4, P4-T3, P4-T4](/diagrams/dm2-postclass-quiz-12-q10-fig1.svg)

**b.** A maximum matching is

$$M = \{(P_1, T_2), (P_2, T_3), (P_3, T_1), (P_4, T_4)\}.$$

It has 4 edges, and no matching can be larger than 4 because there are only 4 players.

**c.** Yes. The matching $M$ covers all 8 vertices, so it is a perfect matching.

## Rubric Notes

Official solution, verbatim (math in KaTeX).

a. (drawing of the bipartite graph, reproduced above as a TikZ redraw)

b. Salah satu maximum matching adalah $M = \{(P_1, T_2), (P_2, T_3), (P_3, T_1), (P_4, T_4)\}$

c. Matching pada jawaban soal b yaitu $M = \{(P_1, T_2), (P_2, T_3), (P_3, T_1), (P_4, T_4)\}$ merupakan salah satu perfect matching.

Re-checked with Python: $M$ is a matching, it covers all vertices, and a brute-force search confirms the maximum matching size is 4.
