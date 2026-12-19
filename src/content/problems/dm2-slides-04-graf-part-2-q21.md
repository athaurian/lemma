---
id: "dm2-slides-04-graf-part-2-q21"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 21
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q21.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 46)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The answer on the slide uses lowercase a, b, c, d for the vertices drawn as A, B, C, D in the figure. The solution keeps the figure's labels."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Apakah graf di samping mempunyai lintasan atau sirkuit Euler? Temukan salah satunya jika ada!

![Graf representasi jembatan Konigsberg dengan verteks $A$, $B$, $C$, $D$](/diagrams/dm2-slides-04-graf-part-2-q21-fig1.svg)

## Hint

Compute all four degrees. A connected multigraph has an Euler circuit when all degrees are even, and an Euler path when exactly two are odd.

## Solution

The graph is the Konigsberg bridge graph: it is connected, and its degrees are

$$\deg(A) = 5, \qquad \deg(B) = 3, \qquad \deg(C) = 3, \qquad \deg(D) = 3$$

(the slide writes them as $\deg(a) = 5$, $\deg(b) = 3$, $\deg(c) = 3$, $\deg(d) = 3$).

- There is **no Euler circuit**, because not every vertex has even degree.
- There is **no Euler path** either, because there are four odd-degree vertices, not exactly two.

So no Euler path or Euler circuit can be found.
