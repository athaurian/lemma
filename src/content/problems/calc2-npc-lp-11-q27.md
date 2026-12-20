---
id: "calc2-npc-lp-11-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 27
question_label: "B9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

9. $F(x, y) = e^{x^{2}+y^{2}}$

## Hint

The exponential is never zero, so the only critical point is the origin. Note also that $F \ge 1$ everywhere.

## Solution

$$F_{x} = 2xe^{x^{2}+y^{2}}, \qquad F_{y} = 2ye^{x^{2}+y^{2}}.$$

Since $e^{x^{2}+y^{2}} > 0$, the only critical point is $(0,0)$. The second derivatives at the origin are

$$F_{xx} = (2 + 4x^{2})e^{x^{2}+y^{2}} = 2, \qquad F_{yy} = (2 + 4y^{2})e^{x^{2}+y^{2}} = 2, \qquad F_{xy} = 4xye^{x^{2}+y^{2}} = 0,$$

so $D = 4 > 0$ and $F_{xx} > 0$. The origin is a local minimum with $F(0,0) = 1$. Because $e^{x^{2}+y^{2}} \ge 1$ for all $(x,y)$, it is the global minimum. The function has no maximum since $F \to \infty$ as $x^{2} + y^{2} \to \infty$.