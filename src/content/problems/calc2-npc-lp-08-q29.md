---
id: "calc2-npc-lp-08-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan polar untuk kurva yang direpresentasikan oleh persamaan kartesian berikut, kemudian tentukan titik polar pada $x = a$ yang diberikan

$xy + 5x + 4y + 19 = 0, \qquad x = 0$

## Hint

Use $x = r\cos\theta$ and $y = r\sin\theta$, so $xy = r^{2}\sin\theta\cos\theta$.

## Solution

With $x = r\cos\theta$ and $y = r\sin\theta$,
$r^{2}\sin\theta\cos\theta + 5r\cos\theta + 4r\sin\theta + 19 = 0.$

At $x = 0$:
$4y + 19 = 0 \implies y = -\frac{19}{4}.$
On the $y$-axis, $\theta = \frac{3\pi}{2}$ with $r = \frac{19}{4}$ (since $y = r\sin\theta = -\frac{19}{4}$). The polar point is $\left(\frac{19}{4}, \frac{3\pi}{2}\right)$.
