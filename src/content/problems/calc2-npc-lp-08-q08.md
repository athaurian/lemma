---
id: "calc2-npc-lp-08-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = t^{2}, \qquad y = t - 2$

## Hint

Solve the $y$ equation for $t$.

## Solution

From $y = t - 2$ we get $t = y + 2$, hence
$x = (y + 2)^{2}.$

This is a parabola opening to the right with vertex $(0,-2)$. As $t$ runs over the reals, $y = t - 2$ covers every real value and $x = t^{2} \ge 0$, so the whole parabola is traced (twice, from $t \ge 0$ and from $t \le 0$). Sketch the parabola through the vertex and the points $(1,-1)$, $(1,-3)$, $(4,0)$.
