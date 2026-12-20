---
id: "calc2-npc-lp-07-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

3. Tentukan persamaan parabola yang memiliki titik puncak (verteks) di $V(3, -2)$ dan titik fokus di $F(3, 1)$. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, dan garis direktriks).

## Hint

The vertex and focus share the same $x$-coordinate, so the axis is vertical. The parameter is $p = |VF|$.

## Solution

The axis is the vertical line $x = 3$ and the focus lies above the vertex, so the parabola opens upward with

$$p = |VF| = 1 - (-2) = 3, \qquad 4p = 12.$$

Hence

$$(x-3)^{2} = 12(y+2),$$

with vertex $(3, -2)$, focus $(3, 1)$ and directrix $y = -2 - 3 = -5$.
