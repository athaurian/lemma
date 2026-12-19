---
id: "dm2-slides-03-relasi-part-3-q03"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi - Part 3"
paper_slug: "dm2-slides-03-relasi-part-3"
question_number: 3
question_label: "24"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-3-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 3.pdf (pp. 24-25)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Slide 24 also draws the relation as a directed graph. The relation is printed in full and the drawing is not reproduced."
---

## Problem

Bentuklah diagram Hasse untuk poset berikut: $(\{1, 2, 3, 4, 5\}, \leq)$

Relasi $\leq = \{(1,1), (1,2), (1,3), (1,4), (1,5), (2,2), (2,3), (2,4), (2,5), (3,3), (3,4), (3,5), (4,4), (4,5), (5,5)\}$

## Hint

This is the ordinary order on numbers, where every pair is comparable. Remove the loops and the edges implied by transitivity.

## Solution

The relation $\leq$ on $A$ is reflexive, antisymmetric and transitive, and every two elements of $A$ are comparable. Hence $(A, \leq)$ is a chain.

- Remove the loops $(x, x)$.
- Remove the shortcut edges: $(i, j)$ with $j - i \ge 2$ follows from the edges of the chain between $i$ and $j$.
- The remaining covering pairs are the consecutive pairs $(1,2)$, $(2,3)$, $(3,4)$ and $(4,5)$.
- Draw each pair upward and drop the arrowheads.

![Hasse diagram of the chain 1 < 2 < 3 < 4 < 5](/diagrams/dm2-slides-03-relasi-part-3-q03-fig1.svg)
