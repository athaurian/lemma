---
id: "calc2-npc-lp-08-q24"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 24
question_label: "B4"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q24.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan kartesian untuk kurva yang direpresentasikan oleh persamaan polar berikut, kemudian tentukan titik kartesian pada $\theta = a$ yang diberikan

$3r^{2} - \cos(\theta) - 2 = 0, \qquad \theta = \frac{\pi}{3}$

## Hint

Use $r^{2} = x^{2} + y^{2}$ and $\cos\theta = \frac{x}{r}$ with $r = \sqrt{x^{2} + y^{2}}$.

## Solution

With $r^{2} = x^{2} + y^{2}$ and $\cos\theta = \frac{x}{r}$,
$3(x^{2} + y^{2}) - 2 = \frac{x}{\sqrt{x^{2} + y^{2}}},$
or, multiplying by $r$,
$\left(3(x^{2} + y^{2}) - 2\right)\sqrt{x^{2} + y^{2}} = x.$
Squaring gives $\left(3(x^{2} + y^{2}) - 2\right)^{2}(x^{2} + y^{2}) = x^{2}$, keeping in mind that $x \ge 0$ on the curve. The curve is a closed oval symmetric about the polar axis.

At $\theta = \frac{\pi}{3}$, $r^{2} = \frac{2 + \cos(\pi/3)}{3} = \frac{5}{6}$, so $r = \sqrt{\frac{5}{6}} = \frac{\sqrt{30}}{6}$. Then
$x = r\cos(\theta) = \frac{\sqrt{30}}{6} \cdot \frac{1}{2} = \frac{\sqrt{30}}{12}, \qquad y = r\sin(\theta) = \frac{\sqrt{30}}{6} \cdot \frac{\sqrt{3}}{2} = \frac{\sqrt{10}}{4}.$
The Cartesian point is $\left(\frac{\sqrt{30}}{12}, \frac{\sqrt{10}}{4}\right)$.
