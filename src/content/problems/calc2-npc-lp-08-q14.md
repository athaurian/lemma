---
id: "calc2-npc-lp-08-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q14.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP08 - Representasi, Sistem, dan Grafik Koordinat Polar.pdf (p. 1)"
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

$x = 2\cos^{3}(t), \qquad y = 2\sin^{3}(t), \qquad 0 \le t \le \frac{\pi}{2}$

## Hint

Factor $x'(t)^{2} + y'(t)^{2}$ with $\cos^{2}(t) + \sin^{2}(t) = 1$. On this interval $\sin(t)\cos(t) \ge 0$.

## Solution

With $x'(t) = -6\cos^{2}(t)\sin(t)$ and $y'(t) = 6\sin^{2}(t)\cos(t)$,
$ds = 6|\sin t\cos t|\,dt = 6\sin(t)\cos(t)\,dt$
on $\left[0, \frac{\pi}{2}\right]$.

**a. Arc length.**
$L = \int_{0}^{\pi/2} 6\sin(t)\cos(t)\,dt = 3\sin^{2}(t)\Big|_{0}^{\pi/2} = 3.$

**b. Area.**
$A = \int y\,dx = \int_{0}^{\pi/2} 2\sin^{3}(t)\left(-6\cos^{2}(t)\sin(t)\right)dt = -12\int_{0}^{\pi/2} \sin^{4}(t)\cos^{2}(t)\,dt.$
Using the beta integral $\int_{0}^{\pi/2}\sin^{4}t\cos^{2}t\,dt = \frac{\pi}{32}$,
$A = -\frac{3\pi}{8}.$
The curve moves left as $t$ grows, so the signed area is negative. The geometric area between the curve and the $x$-axis is $\frac{3\pi}{8}$.

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{\pi/2} 2\sin^{3}(t)\cdot 6\sin(t)\cos(t)\,dt = 24\pi\int_{0}^{\pi/2}\sin^{4}(t)\cos(t)\,dt = 24\pi \cdot \frac{1}{5} = \frac{24\pi}{5}.$
