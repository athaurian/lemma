---
id: "dm2-slides-04-graf-part-2-q20"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 20
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q20.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 45)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints $L = S = \\langle f, b, e, a, d, e, c, f \\rangle$, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Temukan salah satu lintasan dan sirkuit Euler pada graf berikut jika ada!

![Multigraf dengan enam verteks $a$ sampai $f$](/diagrams/dm2-slides-04-graf-part-2-q20-fig1.svg)

## Hint

Check that the graph is connected and that every degree is even.

## Solution

The graph is connected and every vertex has even degree: $\deg(a) = \deg(b) = \deg(c) = \deg(d) = \deg(f) = 2$ and $\deg(e) = 4$. Therefore an Euler circuit exists, and an Euler circuit is also an Euler path.

One such circuit, starting and ending at $f$:

$$L = S = \langle f, b, e, a, d, e, c, f \rangle.$$