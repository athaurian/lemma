---
id: "calc2-npc-lp-11-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 35
question_label: "B17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

17. $F(x, y) = (x - 2)\ln(xy)$

## Hint

The domain is $xy > 0$. From $F_{y} = \frac{x-2}{y} = 0$ you get $x = 2$, then $F_{x} = 0$ fixes $y$.

## Solution

The function is defined for $xy > 0$. Its derivatives are

$$F_{x} = \ln(xy) + \frac{x-2}{x}, \qquad F_{y} = \frac{x-2}{y}.$$

Since $y \neq 0$, $F_{y} = 0$ requires $x = 2$. Then $F_{x} = \ln(2y) + 0 = 0$ gives $2y = 1$, so $y = \frac{1}{2}$. The only critical point is $\left(2, \frac{1}{2}\right)$, where $F = 0\cdot\ln(1) = 0$.

The second derivatives are

$$F_{xx} = \frac{1}{x} + \frac{2}{x^{2}}, \qquad F_{yy} = -\frac{x-2}{y^{2}}, \qquad F_{xy} = \frac{1}{y}.$$

At $\left(2, \frac{1}{2}\right)$, $F_{xx} = 1$, $F_{yy} = 0$ and $F_{xy} = 2$, so $D = 0 - 4 = -4 < 0$. The point is a saddle point and the function has no extremum.