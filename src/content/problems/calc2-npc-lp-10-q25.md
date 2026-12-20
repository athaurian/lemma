---
id: "calc2-npc-lp-10-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 25
question_label: "B7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = x^2\cos(y) + y$. Titik $(2, 0)$.

## Hint

$\cos(y)$ is differentiable everywhere, so the whole function is. Use $\cos(0) = 1$ and $\sin(0) = 0$ when evaluating at $P$.

## Solution

Differentiability. The partial derivatives

$$f_x = 2x\cos(y), \qquad f_y = -x^2\sin(y) + 1$$

are continuous on $\mathbb{R}^2$, so $f$ is differentiable everywhere.

Gradient at the point. At $P(2,0)$, using $\cos 0 = 1$ and $\sin 0 = 0$:

$$f_x(2,0) = 4, \qquad f_y(2,0) = 1,$$

so $\nabla f(2,0) = (4, 1)$.

Tangent plane. With $f(2,0) = 4 + 0 = 4$:

$$z = 4 + 4(x - 2) + 1(y - 0),$$

that is

$$z = 4x + y - 4.$$