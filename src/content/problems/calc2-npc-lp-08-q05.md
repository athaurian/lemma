---
id: "calc2-npc-lp-08-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Dapatkan persamaan kartesian, identifikasi jenis kurva yang terbentuk dan sketsakan

$x = \sec(t), \qquad y = \tan(t)$

## Hint

Use $\sec^{2}(t) - \tan^{2}(t) = 1$.

## Solution

Since $\sec^{2}(t) - \tan^{2}(t) = 1$,
$x^{2} - y^{2} = 1.$

This is a hyperbola with vertices $(\pm 1, 0)$ and asymptotes $y = \pm x$. Because $|x| = |\sec(t)| \ge 1$, the curve covers both branches outside the strip $-1 < x < 1$. Sketch the two branches between the asymptotes.
