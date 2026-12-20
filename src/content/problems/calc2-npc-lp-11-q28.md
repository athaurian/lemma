---
id: "calc2-npc-lp-11-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 28
question_label: "B10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

10. $F(x, y) = x^{2} + y^{2} + \frac{2}{xy}$

## Hint

The domain excludes $x = 0$ and $y = 0$. Setting $F_{x} = F_{y} = 0$ gives $x^{3}y = xy^{3} = 1$.

## Solution

$$F_{x} = 2x - \frac{2}{x^{2}y}, \qquad F_{y} = 2y - \frac{2}{xy^{2}},$$

defined for $xy \neq 0$. Setting both to zero gives $x^{3}y = 1$ and $xy^{3} = 1$. Dividing the first by the second gives $x^{2} = y^{2}$, and since $x^{3}y = 1$ is positive, $x$ and $y$ have the same sign, so $y = x$. Then $x^{4} = 1$, giving the critical points $(1,1)$ and $(-1,-1)$.

The second derivatives are

$$F_{xx} = 2 + \frac{4}{x^{3}y}, \qquad F_{yy} = 2 + \frac{4}{xy^{3}}, \qquad F_{xy} = \frac{2}{x^{2}y^{2}}.$$

At both points $F_{xx} = F_{yy} = 6$ and $F_{xy} = 2$, so $D = 36 - 4 = 32 > 0$ and $F_{xx} > 0$. Both points are local minima with $F(\pm 1, \pm 1) = 4$.