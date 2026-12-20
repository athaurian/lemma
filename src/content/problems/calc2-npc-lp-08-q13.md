---
id: "calc2-npc-lp-08-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 7 - Representasi, Sistem, dan Grafik Koordinat Polar (Kalkulus 2)"
paper_slug: "calc2-npc-lp-08"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-08-q13.py"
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

$x = \ln(t), \qquad y = \frac{t^{2} + 1}{2t}, \qquad 1 \le t \le e$

## Hint

Rewrite $y = \frac{1}{2}\left(t + \frac{1}{t}\right)$, then $ds$ also simplifies to a square.
## Solution

Write $y = \frac{1}{2}\left(t + \frac{1}{t}\right)$, so $x'(t) = \frac{1}{t}$ and $y'(t) = \frac{1}{2}\left(1 - \frac{1}{t^{2}}\right)$. Then
$ds = \sqrt{\frac{1}{t^{2}} + \frac{1}{4}\left(1 - \frac{1}{t^{2}}\right)^{2}}\,dt = \frac{1}{2}\left(1 + \frac{1}{t^{2}}\right)dt.$

**a. Arc length.**
$L = \frac{1}{2}\int_{1}^{e} \left(1 + \frac{1}{t^{2}}\right)dt = \frac{1}{2}\left[t - \frac{1}{t}\right]_{1}^{e} = \frac{1}{2}\left(e - \frac{1}{e}\right).$

**b. Area.**
$A = \int y\,dx = \int_{1}^{e} \frac{1}{2}\left(t + \frac{1}{t}\right)\frac{1}{t}\,dt = \frac{1}{2}\int_{1}^{e} \left(1 + \frac{1}{t^{2}}\right)dt = \frac{1}{2}\left(e - \frac{1}{e}\right).$

**c. Surface area.**
$S = 2\pi\int y\,ds = 2\pi\int_{1}^{e} \frac{1}{2}\left(t + \frac{1}{t}\right)\frac{1}{2}\left(1 + \frac{1}{t^{2}}\right)dt = \frac{\pi}{2}\int_{1}^{e}\left(t + \frac{2}{t} + \frac{1}{t^{3}}\right)dt = \frac{\pi}{2}\left[\frac{t^{2}}{2} + 2\ln t - \frac{1}{2t^{2}}\right]_{1}^{e} = \frac{\pi}{4}\left(e^{2} + 4 - e^{-2}\right).$
