---
id: "calc2-npc-lp-08-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan kartesian untuk kurva yang direpresentasikan oleh persamaan polar berikut, kemudian tentukan titik kartesian pada $\theta = a$ yang diberikan

$2 + 5r\sin(\theta) = 0, \qquad \theta = \frac{4\pi}{3}$

## Hint

Replace $r\sin(\theta)$ with $y$.

## Solution

Use $y = r\sin(\theta)$:
$2 + 5y = 0 \implies y = -\frac{2}{5}.$
The curve is the horizontal line $y = -\frac{2}{5}$.

At $\theta = \frac{4\pi}{3}$, $\sin(\theta) = -\frac{\sqrt{3}}{2}$, so
$r = -\frac{2}{5\sin(\theta)} = \frac{4}{5\sqrt{3}} = \frac{4\sqrt{3}}{15}.$
Then
$x = r\cos(\theta) = \frac{4\sqrt{3}}{15}\left(-\frac{1}{2}\right) = -\frac{2\sqrt{3}}{15}, \qquad y = r\sin(\theta) = -\frac{2}{5}.$
The Cartesian point is $\left(-\frac{2\sqrt{3}}{15}, -\frac{2}{5}\right)$.
