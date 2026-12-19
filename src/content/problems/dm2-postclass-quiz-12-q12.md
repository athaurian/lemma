---
id: "dm2-postclass-quiz-12-q12"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-c"
question_number: 4
question_label: "4C"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 5)"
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

Sebuah klinik kesehatan memiliki 4 dokter $D_i$ untuk $i = 1, 2, 3, 4$ dan 4 ruangan $R_j$ untuk $j = 1, 2, 3, 4$ dengan hubungan kecocokan keahlian dokter dan fasilitas ruangan antara lain $D_1$ dengan $R_2$ dan $R_4$, $D_2$ dengan $R_1$ dan $R_3$, $D_3$ dengan $R_1$ dan $R_4$, sedangkan $D_4$ dengan $R_2$ dan $R_3$.

a. Gambarkan graf bipartite dari permasalahan tersebut.

b. Tentukan maximum matching.

c. Jika ada, tentukan perfect matching.

## Hint

Model the data as a bipartite graph with doctors on one side and rooms on the other. A matching pairs vertices with no shared endpoint, and a perfect matching covers every vertex on both sides.

## Solution

Let $D = \{D_1, D_2, D_3, D_4\}$ and $R = \{R_1, R_2, R_3, R_4\}$, with an edge $D_iR_j$ whenever doctor $i$ can use room $j$.

**a.** The bipartite graph has edge set

$$E = \{(D_1, R_2), (D_1, R_4), (D_2, R_1), (D_2, R_3), (D_3, R_1), (D_3, R_4), (D_4, R_2), (D_4, R_3)\},$$

drawn as

![Bipartite graph with doctors D1 to D4 on top and rooms R1 to R4 below, edges D1-R2, D1-R4, D2-R1, D2-R3, D3-R1, D3-R4, D4-R2, D4-R3](/diagrams/dm2-postclass-quiz-12-q12-fig1.svg)

**b.** A maximum matching is

$$M = \{(D_1, R_4), (D_2, R_3), (D_3, R_1), (D_4, R_2)\}.$$

It has 4 edges, and no matching can be larger than 4 because there are only 4 doctors.

**c.** Yes. The matching $M$ covers all 8 vertices, so it is a perfect matching.

## Rubric Notes

Official solution, verbatim (math in KaTeX).

a. (drawing of the bipartite graph, reproduced above as a TikZ redraw)

b. Salah satu maximum matching adalah $M = \{(D_1, R_4), (D_2, R_3), (D_3, R_1), (D_4, R_2)\}$

c. Matching pada jawaban soal b yaitu $M = \{(D_1, R_4), (D_2, R_3), (D_3, R_1), (D_4, R_2)\}$ merupakan salah satu perfect matching.

Re-checked with Python: $M$ is a matching, it covers all vertices, and a brute-force search confirms the maximum matching size is 4.
