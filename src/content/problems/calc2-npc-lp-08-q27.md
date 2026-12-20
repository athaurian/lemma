---
id: "calc2-npc-lp-08-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan kartesian berikut, kemudian tentukan titik polar pada $x = a$ yang diberikan

$x^{2} - 4x + y^{2} + 2y + 4 = 0, \qquad x = 1$

## Hint

Substitute $x = r\cos\theta$, $y = r\sin\theta$, and use $x^{2} + y^{2} = r^{2}$.

## Solution

With $x = r\cos\theta$ and $y = r\sin\theta$,
$r^{2} - 4r\cos\theta + 2r\sin\theta + 4 = 0,$
that is $r^{2} + 2r\left(\sin\theta - 2\cos\theta\right) + 4 = 0$. Completing the square shows the curve is the circle $(x - 2)^{2} + (y + 1)^{2} = 1$.

At $x = 1$:
$1 - 4 + y^{2} + 2y + 4 = 0 \implies (y + 1)^{2} = 0 \implies y = -1.$
The point $(1,-1)$ has $r = \sqrt{2}$ and $\theta = \frac{7\pi}{4}$, so the polar point is $\left(\sqrt{2}, \frac{7\pi}{4}\right)$ (equivalently $\left(\sqrt{2}, -\frac{\pi}{4}\right)$).
