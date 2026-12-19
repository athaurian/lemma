---
id: "dm2-slides-04-graf-part-2-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 13
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 32)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints that there is no cut vertex and no cut edge, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tuliskan semua cut vertex dari graf H di atas. Tuliskan semua cut edge dari graf H di atas.

![Graf H dengan tujuh verteks](/diagrams/dm2-slides-04-graf-part-2-q13-fig1.svg)

## Hint

Try removing each vertex or edge, or look for a cycle through each one.

## Solution

Both answers are **Tidak ada** (none).

Every vertex of $H$ lies on a cycle, and every edge lies on a cycle, so removing any single vertex or edge leaves the rest connected:

- Vertex $b$ lies on the cycle $b-c-f-g-b$, vertex $c$ on $c-d-e-f-c$, vertex $g$ on $g-f-e-d-c-b-g$, and $a$ is reached from $g$ through the cycle $a-b-g-a$.
- Every edge belongs to one of the cycles $a-b-g-a$, $b-c-f-g-b$, $c-d-e-f-c$, $d-e-f-c-d$.

The slide concludes that $H$ is a **nonseparable graph**.
