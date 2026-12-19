---
id: "dm2-slides-03-relasi-part-3-q04"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi - Part 3"
paper_slug: "dm2-slides-03-relasi-part-3"
question_number: 4
question_label: "38"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-3-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 3.pdf (p. 38)"
rubric_files: []
has_diagram: true
audit_notes:
  - "The diagram repeats the labels d and g. Each drawn node is treated as a distinct element in the solution."
---

## Problem

Manakah diagram yang merupakan lattice?

![Three Hasse diagrams labelled (a), (b), (c)](/diagrams/dm2-slides-03-relasi-part-3-q04-fig1.svg)

## Hint

A poset is a lattice when every pair of elements has both a least upper bound and a greatest lower bound. Look for a pair with two minimal upper bounds or two maximal lower bounds.

## Solution

- Diagram (a) is a lattice: its covering relations are $a \prec b$, $b \prec c$, $b \prec d$, $c \prec e$, $d \prec e$, $e \prec f$, and every pair has a LUB and a GLB (for example $c$ and $d$ have LUB $e$ and GLB $b$).
- Diagram (b) is not a lattice. The elements $b$ and $c$ have the upper bounds $d, e, f$, and since $d$ and $e$ are incomparable they have no LUB. Also $d$ and $e$ have the lower bounds $a, b, c$, and since $b$ and $c$ are incomparable they have no GLB.
- Diagram (c) is a lattice too: reading the repeated labels as distinct nodes (two labelled $d$, two labelled $g$), every pair has a LUB and a GLB, for example $d_1$ and $d_2$ have LUB $h$ and GLB $a$.

The diagrams that are lattices are (a) and (c).
