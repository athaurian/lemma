---
id: "calc2-npc-lp-10-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 19
question_label: "B1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = x^2 + 4y^2 - 2xy$. Titik: $(2, 1)$.

## Hint

A polynomial is differentiable everywhere, and differentiability follows from the continuity of its partial derivatives. The tangent plane at $P(x_0,y_0)$ is $z = f(P) + f_x(P)(x-x_0) + f_y(P)(y-y_0)$.

## Solution

Differentiability. The partial derivatives

$$f_x = 2x - 2y, \qquad f_y = 8y - 2x$$

are polynomials, hence continuous on $\mathbb{R}^2$. A function whose partial derivatives exist and are continuous near a point is differentiable there, so $f$ is differentiable everywhere.

Gradient at the point. At $P(2,1)$:

$$\nabla f(2,1) = \left(f_x(2,1), f_y(2,1)\right) = (4 - 2,\ 8 - 4) = (2, 4).$$

Tangent plane. With $f(2,1) = 4 + 4 - 4 = 4$,

$$z = f(P) + \nabla f(P)\cdot(x - 2, y - 1) = 4 + 2(x - 2) + 4(y - 1),$$

that is

$$z = 2x + 4y - 4.$$