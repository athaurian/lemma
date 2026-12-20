---
id: "calc2-npc-lp-10-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = \ln(x^2 - y^2)$$

## Hint

The domain is $|x| > |y|$. Use the chain rule with $u = x^2 - y^2$: the derivative of $\ln u$ is $1/u$.

## Solution

The domain is $x^2 > y^2$, that is $|x| > |y|$. Let $u = x^2 - y^2$, so $u_x = 2x$ and $u_y = -2y$.

First partials:

$$f_x = \frac{2x}{x^2 - y^2}, \qquad f_y = \frac{-2y}{x^2 - y^2}.$$

Second partials, using the quotient rule:

$$f_{xx} = \frac{2(x^2 - y^2) - 2x(2x)}{(x^2 - y^2)^2} = \frac{-2(x^2 + y^2)}{(x^2 - y^2)^2},$$

$$f_{yy} = \frac{-2(x^2 - y^2) - (-2y)(-2y)}{(x^2 - y^2)^2} = \frac{-2(x^2 + y^2)}{(x^2 - y^2)^2},$$

$$f_{xy} = \frac{\partial}{\partial y}\left[\frac{2x}{x^2 - y^2}\right] = \frac{2x(2y)}{(x^2 - y^2)^2} = \frac{4xy}{(x^2 - y^2)^2}.$$