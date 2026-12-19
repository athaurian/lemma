---
id: "dm2-slides-04-graf-part-3-20221206-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 3
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Lecture slide exercise without a printed answer. The answer is derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan apakah pasangan graf berikut bersifat isomorfik.

![Dua graf dengan delapan simpul masing-masing](/diagrams/dm2-slides-04-graf-part-3-20221206-q03-fig1.svg)

## Hint

Compute the degree of every vertex. A degree that appears in one graph but not in the other rules out an isomorphism.

## Solution

The two graphs are not isomorphic. In $G$ the vertex where the two long diagonals meet the horizontal edge has degree $5$, so the degree sequence of $G$ is

$$(5, 3, 3, 3, 2, 2, 1, 1),$$

while the degree sequence of $H$ is

$$(4, 4, 3, 3, 2, 2, 1, 1).$$

An isomorphism preserves degrees, and the two sequences differ, so no isomorphism exists.
