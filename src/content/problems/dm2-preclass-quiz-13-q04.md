---
id: "dm2-preclass-quiz-13-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 4
question_label: "4"
points: 7
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "tidak isomorfik"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (7.00/7.00, overall grade 100.00/100.00)."
  - "The two graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q04-fig1.tex) and compared against the source crops."
  - "The dropdown blank is a MathJax element without a text layer. The filled value was read from the 150 DPI render and the answer comes from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

![Two 6-vertex graphs, each with 9 edges](/diagrams/dm2-preclass-quiz-13-q04-fig1.svg)

Kedua graf di atas memiliki 6 verteks and 9 sisi, dan mereka bersifat [Blank].

## Hint

Every isomorphism maps a triangle to a triangle. Check whether each graph has one.

## Solution

Both graphs have 6 vertices and 9 edges, and in both every vertex has degree 3.

- Left graph: a square with a vertex above and a vertex below, each joined to the two nearest square corners, plus one curved edge from the top vertex to the bottom vertex. The top vertex together with the two top corners forms a triangle.
- Right graph: a hexagon with one vertical edge and two long diagonals. It has no triangle at all, and its vertices split into the two independent sets $\{$top, lower-left, lower-right$\}$ and $\{$upper-left, upper-right, bottom$\}$, so it is $K_{3,3}$ and bipartite.

A graph isomorphism must map a triangle onto a triangle. Therefore a graph with a triangle cannot be isomorphic to a triangle-free graph. The two graphs are not isomorphic, even though they agree on vertex count, edge count and degree sequence.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 7.00 out of 7.00 (Correct).

Official answer in the review: tidak isomorfik.

Both graphs were re-checked with Python: 6 vertices and 9 edges each, no isomorphism between them, and the right graph is $K_{3,3}$.
