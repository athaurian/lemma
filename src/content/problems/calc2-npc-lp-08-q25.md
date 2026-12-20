---
id: "calc2-npc-lp-08-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 25
question_label: "B5"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan kartesian untuk kurva yang direpresentasikan oleh persamaan polar berikut, kemudian tentukan titik kartesian pada $\theta = a$ yang diberikan

$12r\cos^{2}(\theta) + 12r\sin(\theta)\cos(\theta) - 45\cos(\theta) = 0, \qquad \theta = \frac{\pi}{4}$

## Hint

Factor $\cos\theta$ and replace $r\cos\theta$ and $r\sin\theta$ with $x$ and $y$.

## Solution

Factor:
$12r\cos\theta\left(\cos\theta + \sin\theta\right) = 45\cos\theta.$
For $\cos\theta \neq 0$, divide by $\cos\theta$ and use $x = r\cos\theta$, $y = r\sin\theta$:
$12(x + y) = 45 \implies x + y = \frac{15}{4}.$
The curve is the line $x + y = \frac{15}{4}$ (the points with $\cos\theta = 0$ also satisfy the polar equation trivially).

At $\theta = \frac{\pi}{4}$, $\cos\theta = \sin\theta = \frac{\sqrt{2}}{2}$, so $12r\sqrt{2} = 45$, that is $r = \frac{15\sqrt{2}}{8}$. Then
$x = y = \frac{15\sqrt{2}}{8} \cdot \frac{\sqrt{2}}{2} = \frac{15}{8}.$
The Cartesian point is $\left(\frac{15}{8}, \frac{15}{8}\right)$.
