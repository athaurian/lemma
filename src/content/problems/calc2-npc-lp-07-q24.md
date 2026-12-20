---
id: "calc2-npc-lp-07-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

4. Tentukan persamaan hiperbola yang memiliki asimtot $y = x - 1$ dan $y = -x + 3$, serta melalui titik $P(5, 1)$.

## Hint

The center is the intersection of the asymptotes. With slopes $\pm 1$ the hyperbola has $a = b$, hence $\frac{(x-h)^{2}}{a^{2}} - \frac{(y-k)^{2}}{a^{2}} = 1$.

## Solution

The asymptotes intersect where $x - 1 = -x + 3$, that is at $(2, 1)$, the center. The asymptotes are $y - 1 = \pm(x - 2)$, which gives $\frac{b}{a} = 1$ and

$$\frac{(x-2)^{2}}{a^{2}} - \frac{(y-1)^{2}}{a^{2}} = 1.$$

The point $P(5,1)$ lies on the curve, therefore $\frac{(5-2)^{2}}{a^{2}} = 1$ and $a^{2} = 9 = b^{2}$:

$$\frac{(x-2)^{2}}{9} - \frac{(y-1)^{2}}{9} = 1.$$

The vertices are $(5, 1)$ and $(-1, 1)$, which means $P$ is a vertex, and the foci are $(2 \pm 3\sqrt{2}, 1)$.
