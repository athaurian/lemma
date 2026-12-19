---
id: "dm2-slides-04-graf-part-3-20221206-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 4
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 11)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Lecture slide exercise without a printed answer. The answer is derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan apakah pasangan graf berikut bersifat isomorfik.

![Dua graf dengan lima simpul masing-masing](/diagrams/dm2-slides-04-graf-part-3-20221206-q04-fig1.svg)

## Hint

Both graphs have the same number of vertices, edges and the same degree sequence. Look at how the triangles are arranged.

## Solution

The two graphs are isomorphic. Both have $5$ vertices and $7$ edges, and both have the same degree sequence. More precisely, both have exactly the same structure: two triangles that share one edge, with the two apexes of the triangles joined to the remaining vertex of degree $2$.

In $G$ the shared edge is the one between the upper-left and lower-left vertices, with apexes the top and lower-right vertices. In $H$ the shared edge is the one between the left and middle vertices, with apexes the top and bottom-right vertices. Mapping shared-edge endpoints to shared-edge endpoints, apexes to apexes, and the degree-$2$ vertex to the degree-$2$ vertex sends every triangle to a triangle, so every one of the $7$ edges maps to an edge.
