---
id: "calc2-npc-lp-08-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah persamaan kartesian untuk kurva yang direpresentasikan oleh persamaan polar berikut, kemudian tentukan titik kartesian pada $\theta = a$ yang diberikan

$r\tan(\theta) = \csc(\theta), \qquad \theta = \frac{\pi}{6}$

## Hint

Write everything in terms of $\sin\theta$ and $\cos\theta$, then multiply by $r$.

## Solution

Since $\tan\theta = \frac{\sin\theta}{\cos\theta}$ and $\csc\theta = \frac{1}{\sin\theta}$,
$r\frac{\sin\theta}{\cos\theta} = \frac{1}{\sin\theta} \implies r\sin^{2}\theta = \cos\theta.$
Multiplying by $r$ gives $(r\sin\theta)^{2} = r\cos\theta$, that is
$y^{2} = x.$
The curve is the parabola opening to the right with vertex at the pole.

At $\theta = \frac{\pi}{6}$, $r = \frac{\csc\theta}{\tan\theta} = \frac{2}{1/\sqrt{3}} = 2\sqrt{3}$. Then
$x = r\cos(\theta) = 2\sqrt{3} \cdot \frac{\sqrt{3}}{2} = 3, \qquad y = r\sin(\theta) = 2\sqrt{3} \cdot \frac{1}{2} = \sqrt{3}.$
The Cartesian point is $(3, \sqrt{3})$.
