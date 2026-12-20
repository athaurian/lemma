---
id: "calc2-npc-lp-08-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 34
question_label: "B14"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah eksentrisitas (jika kurva merupakan conic) serta jarak antara kurva dan direktriksnya, sketsakan dan identifikasi bentuk grafik

$r = \frac{6\sin(\theta)}{4\sin(\theta) - \cos(2\theta) + 1}$

## Hint

Use $\cos(2\theta) = 1 - 2\sin^{2}\theta$ to factor the denominator.

## Solution

Since $\cos(2\theta) = 1 - 2\sin^{2}\theta$,
$r = \frac{6\sin\theta}{4\sin\theta - 1 + 2\sin^{2}\theta + 1} = \frac{6\sin\theta}{2\sin\theta(2 + \sin\theta)} = \frac{3}{2 + \sin\theta} = \frac{3/2}{1 + \frac{1}{2}\sin\theta}.$
Comparing with $r = \frac{ed}{1 + e\sin\theta}$ gives $e = \frac{1}{2}$ and $d = 3$.

The curve is an ellipse with focus at the pole and directrix $y = 3$. Its vertices lie on the $y$-axis:
$\theta = \frac{\pi}{2}: \quad r = 1, \qquad \theta = \frac{3\pi}{2}: \quad r = 3,$
so the vertices are $(0,1)$ and $(0,-3)$. The center is $(0,-1)$. The semimajor axis is $2$ (vertical) and the semiminor axis is $\sqrt{3}$ (horizontal).

The shortest distance from the curve to the directrix is measured at the top vertex:
$3 - 1 = 2.$
Sketch a vertical ellipse centered at $(0,-1)$ spanning $y \in [-3, 1]$ and $x \in [-\sqrt{3}, \sqrt{3}]$.
