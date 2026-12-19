---
id: "dm2-slides-04-graf-part-2-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 28
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q28.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 56)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide applies Dirac's theorem and prints the circuit S1, so the entry is checked by script."
  - "The slide writes deg(A) = 4 for the multigraph degrees, which agree with the underlying simple graph here."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Selidiki apakah graf di samping mempunyai sirkuit Hamilton!

![Multigraf dengan verteks $A$, $B$, $C$, $D$](/diagrams/dm2-slides-04-graf-part-2-q28-fig1.svg)

## Hint

Use Dirac's theorem: if every vertex has degree at least $n/2$, a Hamilton circuit exists.

## Solution

Here $n = 4$, so Dirac's theorem requires every vertex to have degree at least $n/2 = 4/2 = 2$:

- $\deg(A) = 4 \Rightarrow 4 \ge 2$
- $\deg(B) = \deg(C) = 3 \Rightarrow 3 \ge 2$
- $\deg(D) = 2 \Rightarrow 2 \ge 2$

Every vertex satisfies the condition, so the graph certainly has a Hamilton circuit. One of them is

$$S_1 = \langle A, B, D, C, A \rangle.$$
