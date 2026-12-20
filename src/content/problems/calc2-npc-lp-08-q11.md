---
id: "calc2-npc-lp-08-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q11.py"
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

$x = \frac{1}{3}t^{3} - t, \qquad y = t^{2}, \qquad -3 \le t \le 3$

## Hint

Compute $x'(t)$ and $y'(t)$ and simplify $ds = \sqrt{x'(t)^{2} + y'(t)^{2}}\,dt$. Here it collapses to a perfect square.

## Solution

With $x'(t) = t^{2} - 1$ and $y'(t) = 2t$,
$ds = \sqrt{(t^{2} - 1)^{2} + 4t^{2}}\,dt = \sqrt{(t^{2} + 1)^{2}}\,dt = (t^{2} + 1)\,dt.$

**a. Arc length.**
$L = \int_{-3}^{3} (t^{2} + 1)\,dt = \left[\frac{t^{3}}{3} + t\right]_{-3}^{3} = 24.$

**b. Area.**
$A = \int y\,dx = \int_{-3}^{3} t^{2}(t^{2} - 1)\,dt = \left[\frac{t^{5}}{5} - \frac{t^{3}}{3}\right]_{-3}^{3} = 2\left(\frac{243}{5} - 9\right) = \frac{396}{5}.$
This is the signed area. Between $t = -1$ and $t = 1$ the curve moves left, so that middle lobe counts negatively.

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{-3}^{3} t^{2}(t^{2} + 1)\,dt = 2\pi\left[\frac{t^{5}}{5} + \frac{t^{3}}{3}\right]_{-3}^{3} = 2\pi \cdot \frac{576}{5} = \frac{1152\pi}{5}.$
