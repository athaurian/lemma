---
id: "calc2-npc-lp-08-q32"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "conic-sections"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q32.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Carilah eksentrisitas (jika kurva merupakan conic) serta jarak antara kurva dan direktriksnya, sketsakan dan identifikasi bentuk grafik

$r = \frac{2}{1 + 4\sin(\theta)}$

## Hint

Compare with $r = \frac{ed}{1 + e\sin\theta}$, and remember the directrix is then $y = d$.

## Solution

Comparing $r = \frac{2}{1 + 4\sin\theta}$ with $r = \frac{ed}{1 + e\sin\theta}$ gives $e = 4$ and $ed = 2$, so $d = \frac{1}{2}$.

The curve is a hyperbola with focus at the pole and directrix $y = \frac{1}{2}$ (one branch is paired with this focus and directrix, the other comes from negative $r$). Its vertices lie on the $y$-axis:
$\theta = \frac{\pi}{2}: \quad r = \frac{2}{5}, \qquad \theta = \frac{3\pi}{2}: \quad r = -\frac{2}{3},$
so the vertices are $\left(0, \frac{2}{5}\right)$ and $\left(0, \frac{2}{3}\right)$. The center is $\left(0, \frac{8}{15}\right)$ and the branches open upward and downward.

The shortest distance from the curve to the directrix is
$\frac{1}{2} - \frac{2}{5} = \frac{1}{10}.$
Sketch a hyperbola with vertical transverse axis and the focus at the origin. Its vertices are $\left(0, \frac{2}{5}\right)$ and $\left(0, \frac{2}{3}\right)$.
