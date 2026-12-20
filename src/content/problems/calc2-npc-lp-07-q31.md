---
id: "calc2-npc-lp-07-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

11. Tentukan persamaan hiperbola yang memiliki asimtot $y = 3x - 2$ dan $y = -3x + 4$, serta melalui titik $P(2, 5)$.

## Hint

The center is the intersection of the asymptotes. For asymptotes with slopes $\pm 3$ the hyperbola has the form $(y-k)^{2} - 9(x-h)^{2} = k_{0}$, and the point $P$ fixes the constant.

## Solution

The asymptotes intersect where $3x - 2 = -3x + 4$, that is at $(1, 1)$, the center. The asymptotes are $y - 1 = \pm 3(x - 1)$, so the hyperbola has the form

$$(y-1)^{2} - 9(x-1)^{2} = K.$$

The point $P(2,5)$ lies on the curve, hence $16 - 9 = 7 = K$ and

$$\frac{(y-1)^{2}}{7} - \frac{(x-1)^{2}}{7/9} = 1.$$

The transverse axis is vertical, with $a^{2} = 7$, $b^{2} = \frac{7}{9}$ and $c = \frac{\sqrt{70}}{3}$. The vertices are $(1, 1 \pm \sqrt{7})$ and the foci are $(1, 1 \pm \frac{\sqrt{70}}{3})$. The asymptotes are $y = 3x - 2$ and $y = -3x + 4$.
