---
id: "calc2-npc-lp-08-q03"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q03.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = 3\cosh(t), \qquad y = 2\sinh(t)$

## Hint

Divide by the semiaxes and use $\cosh^{2}(t) - \sinh^{2}(t) = 1$.

## Solution

Write $\frac{x}{3} = \cosh(t)$ and $\frac{y}{2} = \sinh(t)$. Because $\cosh^{2}(t) - \sinh^{2}(t) = 1$,
$\frac{x^{2}}{9} - \frac{y^{2}}{4} = 1.$

This is a hyperbola with vertices $(\pm 3, 0)$ and asymptotes $y = \pm \frac{2}{3}x$. Since $\cosh(t) \ge 1$, only the right branch $x \ge 3$ is traced. Sketch the right branch opening to the right between its asymptotes.
