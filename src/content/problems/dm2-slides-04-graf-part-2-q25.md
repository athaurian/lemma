---
id: "dm2-slides-04-graf-part-2-q25"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 25
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q25.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 52)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the Hamilton path L and argues that no Hamilton circuit exists, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Temukan salah satu lintasan dan sirkuit Hamilton pada graf berikut jika ada!

![Multigraf dengan verteks $a$ sampai $f$](/diagrams/dm2-slides-04-graf-part-2-q25-fig1.svg)

## Hint

Try to visit every vertex once. The central vertex $e$ has degree 4, so plan around it.

## Solution

A Hamilton path exists, for example

$$L = \langle a, d, e, b, f, c \rangle.$$

The graph has **no Hamilton circuit**: every path that uses all six vertices has to pass through $e$ twice, since $e$ is the only vertex joining the left part $\{a, d\}$ to the right part $\{b, c, f\}$.
