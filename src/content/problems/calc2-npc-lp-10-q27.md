---
id: "calc2-npc-lp-10-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 27
question_label: "B9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian B

Tunjukkan bahwa fungsi $f(x,y)$ berikut dapat didiferensialkan (differentiable) di mana-mana dan hitung gradiennya. Kemudian tentukan persamaan bidang singgung di titik yang diberikan.

Diberikan $f(x,y) = e^x\sin(xy)$. Titik $(0, \pi)$.

## Hint

Use the product rule in $x$ and the chain rule on $\sin(xy)$. At $(0,\pi)$ we have $\sin 0 = 0$ and $\cos 0 = 1$.

## Solution

Differentiability. The partial derivatives

$$f_x = e^x\left[\sin(xy) + y\cos(xy)\right], \qquad f_y = xe^x\cos(xy)$$

are continuous on $\mathbb{R}^2$ (products and compositions of polynomials, exponentials and trigonometric functions), so $f$ is differentiable everywhere.

Gradient at the point. At $P(0,\pi)$, using $\sin 0 = 0$ and $\cos 0 = 1$:

$$f_x(0,\pi) = 1\cdot(0 + \pi \cdot 1) = \pi, \qquad f_y(0,\pi) = 0 \cdot 1 \cdot 1 = 0,$$

so $\nabla f(0,\pi) = (\pi, 0)$.

Tangent plane. With $f(0,\pi) = e^0\sin 0 = 0$:

$$z = 0 + \pi(x - 0) + 0(y - \pi),$$

that is

$$z = \pi x.$$