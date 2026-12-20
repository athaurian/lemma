---
id: "calc2-npc-lp-11-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima)"
paper_slug: "calc2-npc-lp-11"
question_number: 33
question_label: "B15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-11-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP11 - Fungsi Peubah Banyak (Chain Rule, Tangent Plane, Maxima Minima).pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tentukan nilai ekstrem, jika ada, dari fungsi $F$ yang didefinisikan oleh persamaan berikut.

15. $F(x, y) = xy + \frac{50}{x} + \frac{20}{y}$

## Hint

The domain excludes $x = 0$ and $y = 0$. From $F_{x} = 0$ and $F_{y} = 0$ get $y = \frac{50}{x^{2}}$ and $x = \frac{20}{y^{2}}$, then substitute.

## Solution

$$F_{x} = y - \frac{50}{x^{2}}, \qquad F_{y} = x - \frac{20}{y^{2}},$$

defined for $xy \neq 0$. The equations $F_{x} = F_{y} = 0$ give $y = \frac{50}{x^{2}}$ and $x = \frac{20}{y^{2}}$. Substituting the first into the second,

$$x = \frac{20}{(50/x^{2})^{2}} = \frac{20x^{4}}{2500} = \frac{x^{4}}{125},$$

so $x^{3} = 125$ and $x = 5$, then $y = \frac{50}{25} = 2$. The only critical point is $(5, 2)$.

The second derivatives are

$$F_{xx} = \frac{100}{x^{3}}, \qquad F_{yy} = \frac{40}{y^{3}}, \qquad F_{xy} = 1.$$

At $(5,2)$, $F_{xx} = \frac{4}{5}$, $F_{yy} = 5$ and $D = 4 - 1 = 3 > 0$, so the point is a local minimum with $F(5,2) = 10 + 10 + 10 = 30$.