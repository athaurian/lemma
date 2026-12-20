---
id: "calc2-npc-lp-10-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 23
question_label: "B5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q23.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = xe^y + ye^x$. Titik: $(1, 0)$.

## Hint

Apply the product rule to each term. At $(1,0)$ remember $e^0 = 1$ and $e^1 = e$.

## Solution

Differentiability. The partial derivatives

$$f_x = e^y + ye^x, \qquad f_y = xe^y + e^x$$

are continuous on $\mathbb{R}^2$, so $f$ is differentiable everywhere.

Gradient at the point. At $P(1,0)$, using $e^0 = 1$:

$$f_x(1,0) = 1 + 0 = 1, \qquad f_y(1,0) = 1 + e,$$

so $\nabla f(1,0) = (1, 1 + e)$.

Tangent plane. With $f(1,0) = 1\cdot 1 + 0 = 1$:

$$z = 1 + 1(x - 1) + (1 + e)(y - 0),$$

that is

$$z = x + (1 + e)y.$$