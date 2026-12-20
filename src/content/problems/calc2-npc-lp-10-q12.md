---
id: "calc2-npc-lp-10-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = e^{2x}\ln(y)$$

## Hint

The factor $\ln(y)$ is constant in $x$, and $e^{2x}$ is constant in $y$. The domain is $y > 0$.

## Solution

The domain is $y > 0$. Treating the other variable as a constant:

$$f_x = 2e^{2x}\ln(y), \qquad f_y = \frac{e^{2x}}{y}.$$

Second partials:

$$f_{xx} = 4e^{2x}\ln(y), \qquad f_{yy} = -\frac{e^{2x}}{y^2}, \qquad f_{xy} = \frac{2e^{2x}}{y}.$$