---
id: "calc2-npc-lp-08-q10"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q10.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = 4t - 3, \qquad y = 2t + 1$

## Hint

Eliminate $t$ between the two linear equations.

## Solution

From $y = 2t + 1$ we get $t = \frac{y - 1}{2}$. Substituting into $x$,
$x = 4 \cdot \frac{y - 1}{2} - 3 = 2y - 5,$
that is $x - 2y + 5 = 0$.

The curve is a straight line through $(-3, 1)$ (at $t = 0$) with slope $\frac{1}{2}$. Sketch it through $(-5, 0)$ and $(-3, 1)$.
