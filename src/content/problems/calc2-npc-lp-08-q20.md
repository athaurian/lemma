---
id: "calc2-npc-lp-08-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q20.py"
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

$x = t^{2}, \qquad y = t^{3}, \qquad 0 \le t \le 1$

## Hint

$ds = t\sqrt{4 + 9t^{2}}\,dt$. For the surface integral substitute $u = 4 + 9t^{2}$.

## Solution

With $x'(t) = 2t$ and $y'(t) = 3t^{2}$,
$ds = \sqrt{4t^{2} + 9t^{4}}\,dt = t\sqrt{4 + 9t^{2}}\,dt.$

**a. Arc length.**
$L = \int_{0}^{1} t\sqrt{4 + 9t^{2}}\,dt = \frac{1}{27}(4 + 9t^{2})^{3/2}\Big|_{0}^{1} = \frac{13\sqrt{13} - 8}{27}.$

**b. Area.**
$A = \int y\,dx = \int_{0}^{1} t^{3} \cdot 2t\,dt = \frac{2}{5}.$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{1} t^{4}\sqrt{4 + 9t^{2}}\,dt = \frac{4\pi}{243}\left(21\sqrt{13} + 2\ln\left(\frac{3 + \sqrt{13}}{2}\right)\right).$
