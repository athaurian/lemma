---
id: "calc2-npc-lp-08-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah eksentrisitas (jika kurva merupakan conic) serta jarak antara kurva dan direktriksnya, sketsakan dan identifikasi bentuk grafik

$r = \frac{4\sin(\theta)}{2\sin(\theta) + \sin(2\theta)}$

## Hint

Use $\sin(2\theta) = 2\sin\theta\cos\theta$ and cancel $\sin\theta$.

## Solution

Since $\sin(2\theta) = 2\sin\theta\cos\theta$,
$r = \frac{4\sin\theta}{2\sin\theta + 2\sin\theta\cos\theta} = \frac{4\sin\theta}{2\sin\theta(1 + \cos\theta)} = \frac{2}{1 + \cos\theta}.$
Comparing with $r = \frac{ed}{1 + e\cos\theta}$ gives $e = 1$ and $d = 2$.

The curve is a parabola with focus at the pole and directrix $x = 2$. At $\theta = 0$ the radius is $r = 1$, so the vertex is $(1, 0)$. The parabola opens toward negative $x$.

The shortest distance from the curve to the directrix is measured at the vertex:
$2 - 1 = 1.$
Sketch a parabola with vertex $(1,0)$ opening to the left.
