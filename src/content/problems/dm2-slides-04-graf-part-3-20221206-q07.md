---
id: "dm2-slides-04-graf-part-3-20221206-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 7
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 30)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints no exercise label; it is an exercise slide in the deck."
  - "The slide does not name the endpoints of the shortest path. The solution takes the leftmost vertex a as source and the rightmost vertex z as target, and also lists the shortest distance from a to every vertex."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Carilah lintasan terpendek pada graf berbobot berikut ini!

![Graf berbobot dengan simpul a, b, c, d, e, z](/diagrams/dm2-slides-04-graf-part-3-20221206-q07-fig1.svg)

## Hint

Run Dijkstra's algorithm from $a$: repeatedly settle the unsettled vertex with the smallest tentative distance and relax its edges.

## Solution

The slide does not name the endpoints. Taking the leftmost vertex $a$ as the source and the rightmost vertex $z$ as the target (as in the Dijkstra example on the previous slide), the algorithm runs as follows.

- Start: $L(a) = 0$, every other label is $\infty$.
- Settle $a$ $(0)$: $L(b) = 2$, $L(c) = 3$.
- Settle $b$ $(2)$: $L(d) = 7$, $L(e) = 4$.
- Settle $c$ $(3)$: $L(e) = \min(4, 3 + 5) = 4$.
- Settle $e$ $(4)$: $L(d) = \min(7, 4 + 1) = 5$, $L(z) = 4 + 4 = 8$.
- Settle $d$ $(5)$: $L(z) = \min(8, 5 + 2) = 7$.
- Settle $z$ $(7)$: done.

The shortest path is

$$a \to b \to e \to d \to z$$

with total weight $2 + 2 + 1 + 2 = 7$. The shortest distances from $a$ are $b = 2$, $c = 3$, $e = 4$, $d = 5$ and $z = 7$.
