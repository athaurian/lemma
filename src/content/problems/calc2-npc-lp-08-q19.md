---
id: "calc2-npc-lp-08-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The header prints 1-3 April 2025 but the deadline is 3 April 2026, so the term is 2025/2026 Even from the printed semester line."
---

## Problem

Untuk setiap kurva parametrik berikut, tentukan:

a. Panjang busur pada interval yang diberikan
b. Luas daerah di bawah kurva (antara kurva dan sumbu-x)
c. Luas permukaan yang terbentuk jika kurva diputar mengelilingi sumbu-x

$x = 3\cos(t), \qquad y = 3\sin(t), \qquad 0 \le t \le \frac{\pi}{2}$

## Hint

This is a quarter of the circle of radius 3, and $ds = 3\,dt$.

## Solution

With $x'(t) = -3\sin(t)$ and $y'(t) = 3\cos(t)$, $ds = 3\,dt$. The curve is the quarter circle of radius 3 in the first quadrant.

**a. Arc length.**
$L = \int_{0}^{\pi/2} 3\,dt = \frac{3\pi}{2}.$

**b. Area.**
$A = \int y\,dx = \int_{0}^{\pi/2} 3\sin(t)\left(-3\sin(t)\right)dt = -9\int_{0}^{\pi/2}\sin^{2}(t)\,dt = -9 \cdot \frac{\pi}{4} = -\frac{9\pi}{4}.$
The signed area is negative, and the geometric area of the quarter disc is $\frac{9\pi}{4}$.

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{\pi/2} 3\sin(t) \cdot 3\,dt = 18\pi\left[-\cos(t)\right]_{0}^{\pi/2} = 18\pi,$
the area of the hemisphere of radius 3.
