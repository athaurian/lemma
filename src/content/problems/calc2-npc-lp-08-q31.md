---
id: "calc2-npc-lp-08-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah eksentrisitas (jika kurva merupakan conic) serta jarak antara kurva dan direktriksnya, sketsakan dan identifikasi bentuk grafik

$r = \frac{9}{2 + 2\cos(\theta)}$

## Hint

Divide numerator and denominator by 2 and compare with $r = \frac{ed}{1 + e\cos\theta}$.

## Solution

Divide by 2:
$r = \frac{9/2}{1 + \cos\theta}.$
Comparing with $r = \frac{ed}{1 + e\cos\theta}$ gives $e = 1$ and $ed = \frac{9}{2}$, so $d = \frac{9}{2}$.

The curve is a parabola with focus at the pole and directrix $x = \frac{9}{2}$. Its vertex is the point $\left(\frac{9}{4}, 0\right)$, where $\theta = 0$ and $r = \frac{9}{4}$. The parabola opens toward negative $x$ and passes through $\left(0, \pm\frac{9}{2}\right)$ at $\theta = \pm\frac{\pi}{2}$.

The shortest distance from the curve to the directrix is measured at the vertex:
$\frac{9}{2} - \frac{9}{4} = \frac{9}{4}.$
Sketch a parabola with vertex $\left(\frac{9}{4}, 0\right)$ opening to the left, symmetric about the $x$-axis.
