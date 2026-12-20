---
id: "calc2-npc-lp-08-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = t + \frac{1}{t}, \qquad y = t - \frac{1}{t}$

## Hint

Add the two equations and subtract them, since $(t \pm \frac{1}{t})^{2}$ differ only in the cross term.

## Solution

Square both equations:
$x^{2} = t^{2} + 2 + \frac{1}{t^{2}}, \qquad y^{2} = t^{2} - 2 + \frac{1}{t^{2}}.$
Subtracting eliminates $t$:
$x^{2} - y^{2} = 4, \qquad \text{or} \qquad \frac{x^{2}}{4} - \frac{y^{2}}{4} = 1.$

This is a rectangular hyperbola centered at the origin with vertices $(\pm 2, 0)$ and asymptotes $y = \pm x$. The values $t > 0$ trace the right branch and $t < 0$ the left branch (note $t \neq 0$). Sketch both branches opening left and right, approaching the two asymptotes.
