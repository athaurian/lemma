---
id: "dm2-slides-04-graf-part-3-20221206-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 5
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 12)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Lecture slide exercise without a printed answer. The answer is derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan apakah pasangan graf berikut bersifat isomorfik.

![Dua graf dengan enam simpul masing-masing](/diagrams/dm2-slides-04-graf-part-3-20221206-q05-fig1.svg)

## Hint

The vertices, edges and degree sequence all agree. Count the triangles in each graph.

## Solution

The two graphs are not isomorphic. Both have $6$ vertices, $10$ edges and degree sequence $(4, 4, 3, 3, 3, 3)$, so those invariants do not separate them. Counting triangles:

- $G$ has $4$ triangles: $\{T, UL, UR\}$, $\{UL, UR, BL\}$, $\{UL, BL, B\}$ and $\{T, UR, BR\}$ (using the position of each vertex in the figure).
- $H$ has $3$ triangles.

An isomorphism maps triangles to triangles, so the triangle count is an invariant, and $4 \neq 3$. Hence no isomorphism exists.
