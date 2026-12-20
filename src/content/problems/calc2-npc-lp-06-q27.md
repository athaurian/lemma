---
id: "calc2-npc-lp-06-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 6: Irisan Kerucut (Kalkulus 2)"
paper_slug: "calc2-npc-lp-06"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-06-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP06 - Irisan Kerucut.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B - Sintesis Irisan Kerucut

Tentukan persamaan irisan kerucut yang memenuhi sifat-sifat berikut. Sketsakan grafiknya beserta unsur-unsur pentingnya.

Hiperbola, puncak $(0, \pm 2)$, fokus $(0, \pm\sqrt{13})$,.

## Hint

The vertices and foci lie on the $y$-axis, so the transverse axis is vertical. For a hyperbola $b^{2} = c^{2} - a^{2}$.

## Solution

The vertices $(0, \pm 2)$ lie on the $y$-axis, so $a = 2$ and the transverse axis is vertical. The foci $(0, \pm\sqrt{13})$ give $c = \sqrt{13}$. Then

$$b^{2} = c^{2} - a^{2} = 13 - 4 = 9.$$

Therefore the hyperbola is

$$\frac{y^{2}}{4} - \frac{x^{2}}{9} = 1,$$

with asymptotes $y = \pm\frac{2}{3}x$.
