---
id: "calc2-npc-lp-08-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q16.py"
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

$x = t^{2}, \qquad y = \frac{2}{3}t^{3}, \qquad 0 \le t \le 2$

## Hint

Here $ds = 2t\sqrt{1 + t^{2}}\,dt$. For the surface integral use $u = 1 + t^{2}$.

## Solution

With $x'(t) = 2t$ and $y'(t) = 2t^{2}$,
$ds = \sqrt{4t^{2} + 4t^{4}}\,dt = 2t\sqrt{1 + t^{2}}\,dt.$

**a. Arc length.**
$L = \int_{0}^{2} 2t\sqrt{1 + t^{2}}\,dt = \frac{2}{3}(1 + t^{2})^{3/2}\Big|_{0}^{2} = \frac{2}{3}\left(5\sqrt{5} - 1\right).$

**b. Area.**
$A = \int y\,dx = \int_{0}^{2} \frac{2}{3}t^{3} \cdot 2t\,dt = \frac{4}{3}\int_{0}^{2} t^{4}\,dt = \frac{4}{3} \cdot \frac{32}{5} = \frac{128}{15}.$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{2} \frac{2}{3}t^{3} \cdot 2t\sqrt{1 + t^{2}}\,dt = \frac{8\pi}{3}\int_{0}^{2} t^{4}\sqrt{1 + t^{2}}\,dt.$
With $u = 1 + t^{2}$, $\int_{0}^{2} t^{4}\sqrt{1 + t^{2}}\,dt = \frac{1}{2}\int_{1}^{5}(u - 1)^{3/2}u^{1/2}\,du = \frac{266\sqrt{5} + 3\ln\left(2 + \sqrt{5}\right)}{48}$, hence
$S = \frac{8\pi}{3}\left(\frac{10\sqrt{5}}{3} + \frac{2}{15}\right) = \frac{\pi}{18}\left(266\sqrt{5} + 3\ln\left(2 + \sqrt{5}\right)\right).$
