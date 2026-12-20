---
id: "calc2-npc-lp-11-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 23
question_label: "B5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

5. $F(x, y) = 2x^{2} + y^{2} + 8x - 2y + 5$

## Hint

Both second derivatives are positive constants, so any critical point is a minimum. Complete the squares to locate it.

## Solution

$$F_{x} = 4x + 8, \qquad F_{y} = 2y - 2.$$

Setting both to zero gives the critical point $(-2, 1)$. The second derivatives are

$$F_{xx} = 4, \qquad F_{yy} = 2, \qquad F_{xy} = 0, \qquad D = 8 > 0.$$

Since $D > 0$ and $F_{xx} > 0$, the point is a local minimum. Completing the squares,

$$F(x,y) = 2(x+2)^{2} + (y-1)^{2} - 4,$$

shows it is the global minimum, with value $F(-2, 1) = -4$.