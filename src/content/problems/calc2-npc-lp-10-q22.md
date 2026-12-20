---
id: "calc2-npc-lp-10-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 22
question_label: "B4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = 2x^2y - 3xy^2 + y$. Titik: $(1, 2)$.

## Hint

The partial derivatives are polynomials, hence continuous. Evaluate them at $P(1,2)$ and use $z = f(P) + \nabla f(P)\cdot(x - x_0, y - y_0)$.

## Solution

Differentiability. The partial derivatives

$$f_x = 4xy - 3y^2, \qquad f_y = 2x^2 - 6xy + 1$$

are polynomials, hence continuous on $\mathbb{R}^2$, so $f$ is differentiable everywhere.

Gradient at the point. At $P(1,2)$:

$$f_x(1,2) = 8 - 12 = -4, \qquad f_y(1,2) = 2 - 12 + 1 = -9,$$

so $\nabla f(1,2) = (-4, -9)$.

Tangent plane. With $f(1,2) = 4 - 12 + 2 = -6$:

$$z = -6 - 4(x - 1) - 9(y - 2),$$

that is

$$z = -4x - 9y + 16.$$