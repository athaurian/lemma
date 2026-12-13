---
id: "calc1-uas-2025-q04"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "uas"
assessment_title: "UAS Calculus 1 (2025/2026)"
paper_slug: "calc1-uas-2025"
question_number: 4
question_label: "4"
points: 15
language: "id"
topics:
  - "integral-applications"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-uas-2025-q04.py"
source_files:
  - "calc_01/exams/uas-2025/uas_2025_official.pdf (p. 8)"
  - "calc_01/exams/uas-2025/uas_2025_soal.pdf (p. 8)"
rubric_files: []
has_diagram: false
---

## Problem

Hitunglah luas daerah di antara kurva fungsi $y = x\ln(x+1)$, garis $x = 3$, dan sumbu-$x$.

## Hint

Sketch the boundary first. The curve meets the $x$-axis at $x = 0$ and stays above it on $[0,3]$, so integrate $x\ln(x+1)$ by parts with $u = \ln(x+1)$.

## Solution

On $[0,3]$ the curve lies on or above the $x$-axis. Indeed $x\ln(x+1) = 0$ only at $x = 0$, since $\ln(x+1) = 0$ iff $x = 0$. The area is therefore

$$A = \int_0^3 x\ln(x+1)\,dx.$$

Integrate by parts with $u = \ln(x+1)$ and $dv = x\,dx$, which gives $du = \frac{dx}{x+1}$ and $v = \frac{x^2}{2}$.

$$A = \left[\frac{x^2}{2}\ln(x+1)\right]_0^3 - \frac{1}{2}\int_0^3 \frac{x^2}{x+1}\,dx.$$

Polynomial division gives $\frac{x^2}{x+1} = x - 1 + \frac{1}{x+1}$, hence

$$\int_0^3 \frac{x^2}{x+1}\,dx = \left[\frac{x^2}{2} - x + \ln(x+1)\right]_0^3 = \frac{9}{2} - 3 + \ln 4 = \frac{3}{2} + \ln 4.$$

Combining,

$$A = \frac{9}{2}\ln 4 - \frac{1}{2}\left(\frac{3}{2} + \ln 4\right) = 4\ln 4 - \frac{3}{4} = \boxed{8\ln 2 - \frac{3}{4}} \approx 4.795.$$
