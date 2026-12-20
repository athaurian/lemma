---
id: "calc2-npc-lp-10-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A

Diberikan fungsi peubah banyak $f(x,y)$, tentukan turunan parsial pertama $f_x(x,y)$, dan $f_y(x,y)$, serta turunan parsial kedua $f_{xx}(x,y)$, $f_{yy}(x,y)$, dan $f_{xy}(x,y)$.

$$f(x,y) = (3x^2 + 2y^3)^4$$

## Hint

Use the chain rule with the inner function $g(x,y) = 3x^2 + 2y^3$, so that $f = g^4$. Differentiate $f = g^4$ once, then differentiate each first derivative again.

## Solution

Write $g = 3x^2 + 2y^3$, so $f = g^4$ and $g_x = 6x$, $g_y = 6y^2$.

First partials, by the chain rule:

$$f_x = 4g^3 \cdot 6x = 24x(3x^2 + 2y^3)^3, \qquad f_y = 4g^3 \cdot 6y^2 = 24y^2(3x^2 + 2y^3)^3.$$

Second partials, differentiating again with the product and chain rules:

$$f_{xx} = 24g^3 + 24x \cdot 3g^2 \cdot 6x = 24g^2\left(g + 18x^2\right) = 24(3x^2+2y^3)^2(21x^2 + 2y^3),$$

$$f_{yy} = 48y\,g^3 + 24y^2 \cdot 3g^2 \cdot 6y^2 = 48y\,g^2\left(g + 9y^3\right) = 48y(3x^2+2y^3)^2(3x^2 + 11y^3),$$

$$f_{xy} = \frac{\partial}{\partial y}\left[24x g^3\right] = 24x \cdot 3g^2 \cdot 6y^2 = 432xy^2(3x^2+2y^3)^2.$$

As expected from the equality of mixed partials, $f_{xy} = f_{yx}$.