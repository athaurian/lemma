---
id: "calc2-npc-lp-08-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = \cos^{3}(t), \qquad y = \sin^{3}(t)$

## Hint

Write the cubes through the identity $\cos^{2}(t) + \sin^{2}(t) = 1$.

## Solution

Take the two-thirds power of each coordinate:
$x^{2/3} = \cos^{2}(t), \qquad y^{2/3} = \sin^{2}(t),$
so
$x^{2/3} + y^{2/3} = \cos^{2}(t) + \sin^{2}(t) = 1.$

The curve is the astroid, a hypocycloid with four cusps. It lies inside $[-1,1] \times [-1,1]$, is symmetric about both axes, and touches the axes at the cusps $(1,0)$, $(0,1)$, $(-1,0)$, $(0,-1)$. To sketch it, draw the quarter arc from $(1,0)$ to $(0,1)$ sagging toward the origin, then reflect it across both axes.
