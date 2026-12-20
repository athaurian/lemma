---
id: "calc2-npc-lp-10-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = \sin(xy^2) + x^2y$$

## Hint

Apply the chain rule to $\sin(xy^2)$ with inner function $xy^2$, and the product rule to $x^2y$.

## Solution

For $f_x$, the inner function of the sine is $xy^2$ with $x$-derivative $y^2$, while for $f_y$ its $y$-derivative is $2xy$.

$$f_x = y^2\cos(xy^2) + 2xy,$$

$$f_y = 2xy\cos(xy^2) + x^2.$$

Second partials:

$$f_{xx} = -y^4\sin(xy^2) + 2y,$$

$$f_{yy} = 2x\cos(xy^2) - 4x^2y^2\sin(xy^2),$$

$$f_{xy} = \frac{\partial}{\partial y}\left[y^2\cos(xy^2) + 2xy\right] = 2y\cos(xy^2) - 2xy^3\sin(xy^2) + 2x.$$