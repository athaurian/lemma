---
id: "calc2-npc-lp-07-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

1. Tentukan persamaan elips dengan pusat di $C(2, -3)$, fokus di $F(2, 0)$ dan $F'(2, -6)$, serta panjang sumbu mayor $= 10$.

## Hint

The foci lie on a vertical line through the center. Use $c$ = distance from center to focus and $a$ = half the major axis, then $b^{2} = a^{2} - c^{2}$.

## Solution

The foci $(2,0)$ and $(2,-6)$ are symmetric about the center $(2,-3)$, and they lie on the vertical line $x = 2$, hence the major axis is vertical with $c = 3$. The major axis has length $10$, hence $a = 5$ and

$$b^{2} = a^{2} - c^{2} = 25 - 9 = 16.$$

Hence

$$\frac{(x-2)^{2}}{16} + \frac{(y+3)^{2}}{25} = 1.$$

- Vertices: $(2, 2)$ and $(2, -8)$
- Co-vertices: $(-2, -3)$ and $(6, -3)$
- Minor axis length: $8$
