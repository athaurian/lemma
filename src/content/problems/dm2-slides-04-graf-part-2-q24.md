---
id: "dm2-slides-04-graf-part-2-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 24
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q24.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 51)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide lists several Hamilton paths and circuits as the worked answer, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Temukan salah satu lintasan dan sirkuit Hamilton pada graf di bawah jika ada!

![Multigraf dengan verteks $A$, $B$, $C$, $D$](/diagrams/dm2-slides-04-graf-part-2-q24-fig1.svg)

## Hint

A Hamilton path visits every vertex exactly once. A Hamilton circuit does the same and returns to the start.

## Solution

Some Hamilton paths are

- $L_1 = \langle A, B, D, C \rangle$
- $L_2 = \langle B, A, C, D \rangle$
- $L_3 = \langle D, C, A, B \rangle$

and some Hamilton circuits are

- $S_1 = \langle A, B, D, C, A \rangle$
- $S_2 = \langle D, C, A, B, D \rangle$.

Each sequence visits all four vertices exactly once (the circuits return to their starting vertex).
