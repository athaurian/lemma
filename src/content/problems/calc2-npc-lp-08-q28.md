---
id: "calc2-npc-lp-08-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan kartesian berikut, kemudian tentukan titik polar pada $x = a$ yang diberikan

$9x^{2} - 4y^{2} = 36, \qquad x = 2$

## Hint

Replace $x^{2}$ and $y^{2}$ with $r^{2}\cos^{2}\theta$ and $r^{2}\sin^{2}\theta$.

## Solution

With $x = r\cos\theta$ and $y = r\sin\theta$,
$9r^{2}\cos^{2}\theta - 4r^{2}\sin^{2}\theta = 36 \implies r^{2}\left(9\cos^{2}\theta - 4\sin^{2}\theta\right) = 36.$
The curve is the hyperbola $\frac{x^{2}}{4} - \frac{y^{2}}{9} = 1$.

At $x = 2$:
$36 - 4y^{2} = 36 \implies y = 0.$
The point $(2,0)$ has $r = 2$ and $\theta = 0$, so the polar point is $(2, 0)$.
