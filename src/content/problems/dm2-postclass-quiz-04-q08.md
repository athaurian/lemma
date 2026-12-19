---
id: "dm2-postclass-quiz-04-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 04 - Tipe Rinjani (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-04-rinjani"
question_number: 4
question_label: "4R"
points: 25
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ4/PCQ-04-Rinjani-contoh_solusi.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source, but it prints the full question stem, so the Problem section is transcribed verbatim from it."
  - "Tipe Kerinci, Tipe Rinjani and Tipe Semeru are three quiz codes, so each variant is filed as its own paper."
  - "Academic year and term inferred from the printed date (Kamis, 26 Februari 2026) as 2025/2026 Even."
---

## Problem

Tentukan solusi eksplisit relasi rekurensi berikut

$$a_n = 10 \cdot a_{n-2} + 3 \cdot a_{n-1} \quad \text{berlaku untuk } n \ge 2$$

Syarat awal: $a_0 = 8$ dan $a_1 = 2$

## Hint

Rewrite the recurrence as $a_n - 3a_{n-1} - 10a_{n-2} = 0$, solve the characteristic equation $r^2 - 3r - 10 = 0$, and fit the two roots to the initial values.

## Solution

The recurrence is linear, homogeneous, and has constant coefficients. Written in standard form,

$$a_n - 3 a_{n-1} - 10 a_{n-2} = 0.$$

The characteristic equation is

$$r^2 - 3r - 10 = 0, \qquad (r-5)(r+2) = 0,$$

with roots $r_1 = 5$ and $r_2 = -2$. Hence the general solution is

$$a_n = \alpha 5^n + \beta (-2)^n.$$

The initial conditions give

$$\alpha + \beta = 8, \qquad 5\alpha - 2\beta = 2.$$

Substituting $\beta = 8 - \alpha$ into the second equation,

$$5\alpha - 2(8 - \alpha) = 2 \implies 7\alpha = 18 \implies \alpha = \frac{18}{7}, \qquad \beta = \frac{38}{7}.$$

Therefore

$$a_n = \frac{18}{7} 5^n + \frac{38}{7} (-2)^n.$$

Check: $a_0 = 18/7 + 38/7 = 8$ and $a_1 = 90/7 - 76/7 = 2$, and $a_2 = 10 \cdot 8 + 3 \cdot 2 = 86$ matches $\frac{18}{7} \cdot 25 + \frac{38}{7} \cdot 4 = 86$.

## Rubric Notes

Point weight printed in the source: 25 points.

Official solution, verbatim (math in KaTeX):

- Persamaan karakteristik: $y^2 - 3y - 10 = 0$
- $(y - 5)(y + 2) = 0$
- Akar-akar persamaan karakteristik: $y_1 = 5$ dan $y_2 = -2$
- Solusi umum: $a_n = \alpha \cdot 5^n + \beta \cdot (-2)^n$
- Substitusi syarat awal
- $a_0 = \alpha \cdot 5^0 + \beta \cdot (-2)^0 = \alpha + \beta = 8$
- $a_1 = \alpha \cdot 5^1 + \beta \cdot (-2)^1 = 5\alpha - 2\beta = 2$
- Diperoleh $\alpha = \frac{18}{7}$ dan $\beta = \frac{38}{7}$
- Solusi eksplisit: $a_n = \frac{18}{7} \cdot 5^n + \frac{38}{7} \cdot (-2)^n$
