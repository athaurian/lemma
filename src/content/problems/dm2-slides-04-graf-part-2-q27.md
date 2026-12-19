---
id: "dm2-slides-04-graf-part-2-q27"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 27
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q27.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 55)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide applies Ore's theorem and prints the circuit S1, so the entry is checked by script."
  - "Ore's theorem is stated for simple graphs. The figure is a multigraph, so the check uses its underlying simple graph."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Selidiki apakah graf di samping mempunyai sirkuit Hamilton!

![Multigraf dengan verteks $A$, $B$, $C$, $D$](/diagrams/dm2-slides-04-graf-part-2-q27-fig1.svg)

## Hint

Use Ore's theorem: if every pair of non-adjacent vertices has degree sum at least $n$, a Hamilton circuit exists.

## Solution

The underlying simple graph has $n = 4$ vertices. The non-adjacent pairs are $A, D$ and $B, C$ (ignore the parallel edges). By Ore's theorem we check the degree sums against $n = 4$:

- $\deg(A) + \deg(D) = 4 + 2 = 6 \ge 4$
- $\deg(B) + \deg(C) = 3 + 3 = 6 \ge 4$

Both sums satisfy the condition, so the graph certainly has a Hamilton circuit. One of them is

$$S_1 = \langle A, B, D, C, A \rangle.$$
