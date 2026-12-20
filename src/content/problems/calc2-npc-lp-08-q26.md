---
id: "calc2-npc-lp-08-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan kartesian berikut, kemudian tentukan titik polar pada $x = a$ yang diberikan

$2(x + 1)^{2} - 3(y + 1)^{2} = -2, \qquad x = 0$

## Hint

Expand the squares, then substitute $x = r\cos\theta$ and $y = r\sin\theta$.

## Solution

Expand:
$2x^{2} + 4x + 2 - 3y^{2} - 6y - 3 = -2 \implies 2x^{2} - 3y^{2} + 4x - 6y + 1 = 0.$
With $x = r\cos\theta$ and $y = r\sin\theta$,
$r^{2}\left(2\cos^{2}\theta - 3\sin^{2}\theta\right) + 2r\left(2\cos\theta - 3\sin\theta\right) + 1 = 0.$
This is a hyperbola centered at $(-1,-1)$.

At $x = 0$:
$2 - 3(y + 1)^{2} = -2 \implies (y + 1)^{2} = \frac{4}{3} \implies y = -1 \pm \frac{2\sqrt{3}}{3}.$
On the $y$-axis $x = r\cos\theta = 0$, so $\theta = \frac{\pi}{2}$ and $r = y$. The polar points are
$\left(-1 + \frac{2\sqrt{3}}{3}, \frac{\pi}{2}\right), \qquad \left(-1 - \frac{2\sqrt{3}}{3}, \frac{\pi}{2}\right),$
where the second can also be written $\left(1 + \frac{2\sqrt{3}}{3}, \frac{3\pi}{2}\right)$.
