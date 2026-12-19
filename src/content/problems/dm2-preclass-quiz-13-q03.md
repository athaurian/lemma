---
id: "dm2-preclass-quiz-13-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 3
question_label: "3"
points: 7
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "isomorfik"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (7.00/7.00, overall grade 100.00/100.00)."
  - "The two graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q03-fig1.tex) and compared against the source crops."
  - "The dropdown blank is a MathJax element without a text layer. The filled value was read from the 150 DPI render and the answer comes from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

![Two 6-vertex graphs, each with 9 edges](/diagrams/dm2-preclass-quiz-13-q03-fig1.svg)

Kedua graf di atas masing-masing memiliki 6 verteks dan 9 sisi, dan keduanya bersifat [Blank].

## Hint

Count the edges at each vertex first. If both graphs turn out to be 3-regular and bipartite, they are both the same complete bipartite graph.

## Solution

Both graphs have 6 vertices and 9 edges, and in both every vertex has degree 3.

- Left graph: the outer square has 4 edges, each diagonal is split by an inner vertex into 2 edges, and the horizontal edge between the inner vertices adds 1, giving $4 + 4 + 1 = 9$ edges.
- Right graph: the sides of the outer triangle, the three spokes from the center, the vertical split by the middle vertex, and one curved edge, again 9.

Neither graph contains a triangle, and a 3-regular graph on 6 vertices that is triangle-free is bipartite with parts of size 3 and 3, that is, it is exactly $K_{3,3}$. Explicit bipartitions read from the drawings:

- Left: $\{$top-left, bottom-right, inner-left$\}$ and $\{$top-right, bottom-left, inner-right$\}$.
- Right: $\{$apex, center, bottom-middle$\}$ and $\{$bottom-left, bottom-right, middle$\}$.

Every edge joins the two parts in both cases. Both graphs are therefore $K_{3,3}$, which makes them isomorphic to each other.

## Rubric Notes

Point weight printed in the source: Question 3, Mark 7.00 out of 7.00 (Correct).

Official answer in the review: isomorfik.

Both graphs were re-checked with Python: each is isomorphic to $K_{3,3}$, and an explicit isomorphism exists.
