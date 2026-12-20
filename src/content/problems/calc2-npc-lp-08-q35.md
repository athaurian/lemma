---
id: "calc2-npc-lp-08-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 35
question_label: "B15"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah eksentrisitas (jika kurva merupakan conic) serta jarak antara kurva dan direktriksnya, sketsakan dan identifikasi bentuk grafik

$r = \frac{2\sin^{2}(\theta) + \sin(2\theta)}{\sin(\theta) + \cos(\theta)}$

## Hint

Factor the numerator: $2\sin^{2}\theta + 2\sin\theta\cos\theta = 2\sin\theta(\sin\theta + \cos\theta)$.

## Solution

Factor the numerator:
$r = \frac{2\sin^{2}\theta + 2\sin\theta\cos\theta}{\sin\theta + \cos\theta} = \frac{2\sin\theta(\sin\theta + \cos\theta)}{\sin\theta + \cos\theta} = 2\sin\theta.$
Multiply by $r$:
$r^{2} = 2r\sin\theta \implies x^{2} + y^{2} = 2y \implies x^{2} + (y - 1)^{2} = 1.$
The curve is a circle of radius 1 centered at $(0,1)$, passing through the pole.

A circle is a conic with eccentricity $e = 0$. With $e = 0$ the focus-directrix definition degenerates (the directrix recedes to infinity), so no finite directrix exists and the distance between the curve and the directrix is undefined. Sketch the circle through $(0,0)$, $(1,1)$, $(0,2)$, and $(-1,1)$.
