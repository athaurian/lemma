---
id: "calc2-npc-lp-10-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = e^{x}\sin(x^2 + y^2)$$

## Hint

Apply the product rule in $x$ (the factor $e^x$ and the sine) and the chain rule with $u = x^2 + y^2$.

## Solution

Let $u = x^2 + y^2$. Then $u_x = 2x$ and $u_y = 2y$, and the derivative of $\sin u$ is $\cos u$.

First partials:

$$f_x = e^x \sin u + e^x \cos u \cdot 2x = e^x\left[\sin u + 2x\cos u\right],$$

$$f_y = e^x \cos u \cdot 2y = 2y\,e^x\cos u.$$

Second partials:

$$f_{xx} = e^x\left[\sin u + 2x\cos u\right] + e^x\left[2x\cos u + 2\cos u - 4x^2\sin u\right] = e^x\left[(1 - 4x^2)\sin u + (4x + 2)\cos u\right],$$

$$f_{yy} = 2e^x\left[\cos u - 2y^2\sin u\right],$$

$$f_{xy} = \frac{\partial}{\partial y}\left[e^x(\sin u + 2x\cos u)\right] = e^x\left[2y\cos u - 4xy\sin u\right] = 2y\,e^x\left[\cos u - 2x\sin u\right],$$

where again $u = x^2 + y^2$.