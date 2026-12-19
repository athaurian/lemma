---
id: "dm2-slides-04-graf-part-2-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 22
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q22.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 47)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The answer on the slide uses lowercase a, b, c, d for the vertices drawn as A, B, C, D in the figure. The solution keeps the figure's labels."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Apakah graf di samping mempunyai lintasan atau sirkuit Euler? Temukan salah satunya jika ada!

![Multigraf dengan verteks $A$, $B$, $C$, $D$](/diagrams/dm2-slides-04-graf-part-2-q22-fig1.svg)

## Hint

Count the degrees. With exactly two odd vertices, an Euler path exists between them.

## Solution

The graph is connected with degrees

$$\deg(A) = 4, \qquad \deg(B) = 3, \qquad \deg(C) = 3, \qquad \deg(D) = 2$$

(the slide writes them as $\deg(a) = 4$, $\deg(b) = 3$, $\deg(c) = 3$, $\deg(d) = 2$). By the Euler theorem:

- there is an **Euler path** but **no Euler circuit**, because exactly two vertices, $B$ and $C$, have odd degree.
- one Euler path is $L = \langle B, D, C, A, B, A, C \rangle$: it uses $B-D$, $D-C$, $C-A$, $A-B$, $B-A$, $A-C$, which is every edge exactly once.
