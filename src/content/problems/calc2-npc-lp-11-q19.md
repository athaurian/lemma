---
id: "calc2-npc-lp-11-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 19
question_label: "B1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

1. $F(x, y) = x^{2} - y^{2} + 4x + 2y + 1$

## Hint

Critical points satisfy $F_{x} = F_{y} = 0$. Classify them with the second-derivative test $D = F_{xx}F_{yy} - F_{xy}^{2}$.

## Solution

$$F_{x} = 2x + 4, \qquad F_{y} = -2y + 2.$$

Setting both to zero gives $x = -2$ and $y = 1$, so $(-2, 1)$ is the only critical point. The second derivatives are

$$F_{xx} = 2, \qquad F_{yy} = -2, \qquad F_{xy} = 0, \qquad D = (2)(-2) - 0^{2} = -4 < 0.$$

Since $D < 0$, the point $(-2, 1)$ is a saddle point. The function has no local extremum, with $F(-2,1) = -2$ as its saddle value.