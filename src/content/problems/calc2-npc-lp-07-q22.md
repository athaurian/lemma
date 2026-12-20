---
id: "calc2-npc-lp-07-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7: Translasi dan Rotasi Irisan Kerucut"
paper_slug: "calc2-npc-lp-07"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-07-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP07 - Translasi dan Rotasi Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat geometris berikut. Sketsakan pula grafiknya beserta unsur-unsur pentingnya (fokus, verteks, direktriks/asimtot bila relevan).

2. Tentukan persamaan hiperbola yang memiliki asimtot $y = 2x + 1$ dan $y = -2x + 5$, serta melalui titik $P(4,3)$

## Hint

The center is the intersection of the two asymptotes. Write the hyperbola as $\frac{(x-h)^{2}}{a^{2}} - \frac{(y-k)^{2}}{b^{2}} = 1$ with $\frac{b}{a} = 2$ taken from the asymptote slopes, then impose that $P$ lies on the curve.

## Solution

The asymptotes intersect where $2x + 1 = -2x + 5$, that is at $x = 1$, $y = 3$. So the center is $(1, 3)$ and the asymptotes are $y - 3 = \pm 2(x - 1)$. For a horizontal transverse axis, $\frac{b}{a} = 2$, so write

$$\frac{(x-1)^{2}}{a^{2}} - \frac{(y-3)^{2}}{4a^{2}} = 1.$$

The point $P(4,3)$ lies on the hyperbola, so $\frac{(4-1)^{2}}{a^{2}} = 1$, giving $a^{2} = 9$ and $b^{2} = 36$:

$$\frac{(x-1)^{2}}{9} - \frac{(y-3)^{2}}{36} = 1.$$

Since $a = 3$ and $P(4,3)$ is $3$ units from the center along the transverse axis, $P$ is a vertex. The other vertex is $(-2, 3)$ and the foci are $(1 \pm 3\sqrt{5}, 3)$.
