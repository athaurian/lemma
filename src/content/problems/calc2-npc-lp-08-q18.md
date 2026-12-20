---
id: "calc2-npc-lp-08-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q18.py"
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

$x = 4t, \qquad y = 3t^{2}, \qquad 0 \le t \le 1$

## Hint

$ds = 2\sqrt{4 + 9t^{2}}\,dt$. Use $\int\sqrt{a^{2} + u^{2}}\,du = \frac{u}{2}\sqrt{a^{2} + u^{2}} + \frac{a^{2}}{2}\ln\left(u + \sqrt{a^{2} + u^{2}}\right)$.

## Solution

With $x'(t) = 4$ and $y'(t) = 6t$,
$ds = \sqrt{16 + 36t^{2}}\,dt = 2\sqrt{4 + 9t^{2}}\,dt.$

**a. Arc length.**
$L = 2\int_{0}^{1}\sqrt{4 + 9t^{2}}\,dt = \left[t\sqrt{4 + 9t^{2}} + \frac{4}{3}\ln\left(3t + \sqrt{4 + 9t^{2}}\right)\right]_{0}^{1} = \sqrt{13} + \frac{4}{3}\ln\left(\frac{3 + \sqrt{13}}{2}\right).$

**b. Area.**
$A = \int y\,dx = \int_{0}^{1} 3t^{2} \cdot 4\,dt = 4.$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{0}^{1} 3t^{2}\cdot 2\sqrt{4 + 9t^{2}}\,dt = 12\pi\int_{0}^{1} t^{2}\sqrt{4 + 9t^{2}}\,dt.$
With $u = 3t$, $\int_{0}^{1} t^{2}\sqrt{4 + 9t^{2}}\,dt = \frac{1}{27}\left[\frac{33\sqrt{13}}{4} - 2\ln\left(\frac{3 + \sqrt{13}}{2}\right)\right]$, hence
$S = \frac{11\pi}{3}\sqrt{13} - \frac{8\pi}{9}\ln\left(\frac{3 + \sqrt{13}}{2}\right).$
