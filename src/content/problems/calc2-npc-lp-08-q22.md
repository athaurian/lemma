---
id: "calc2-npc-lp-08-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan kartesian untuk kurva yang direpresentasikan oleh persamaan polar berikut, kemudian tentukan titik kartesian pada $\theta = a$ yang diberikan

$2r\cos(\theta)\sin(\theta) + 9\sin(\theta) = 0, \qquad \theta = \frac{\pi}{6}$

## Hint

Multiply by $r$ and use $x = r\cos\theta$, $y = r\sin\theta$.

## Solution

Multiply the equation by $r$:
$2(r\cos\theta)(r\sin\theta) + 9r\sin\theta = 0 \implies 2xy + 9y = 0 \implies y(2x + 9) = 0.$
The curve is the pair of lines $y = 0$ and $x = -\frac{9}{2}$.

At $\theta = \frac{\pi}{6}$, $\sin(\theta) = \frac{1}{2}$ and $\cos(\theta) = \frac{\sqrt{3}}{2}$, so $2r\cos\theta + 9 = 0$ gives $r\sqrt{3} = -9$, that is $r = -3\sqrt{3}$. Then
$x = r\cos(\theta) = -3\sqrt{3} \cdot \frac{\sqrt{3}}{2} = -\frac{9}{2}, \qquad y = r\sin(\theta) = -\frac{3\sqrt{3}}{2}.$
The Cartesian point is $\left(-\frac{9}{2}, -\frac{3\sqrt{3}}{2}\right)$.
