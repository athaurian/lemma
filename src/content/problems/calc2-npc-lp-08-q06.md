---
id: "calc2-npc-lp-08-q06"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q06.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = 5\cos(t), \qquad y = 4\sin(t)$

## Hint

Write $\frac{x}{5} = \cos(t)$ and $\frac{y}{4} = \sin(t)$.

## Solution

From $\frac{x}{5} = \cos(t)$ and $\frac{y}{4} = \sin(t)$, and $\cos^{2}(t) + \sin^{2}(t) = 1$,
$\frac{x^{2}}{25} + \frac{y^{2}}{16} = 1.$

This is an ellipse centered at the origin with horizontal semiaxis 5 and vertical semiaxis 4, so the vertices are $(\pm 5, 0)$ and $(0, \pm 4)$. As $t$ runs over $[0, 2\pi]$ the whole ellipse is traced. Sketch an oval wider than it is tall through those four points.
