---
id: "calc2-npc-lp-10-q33"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 33
question_label: "B15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = x^y, \qquad P(1, 2)$$

## Hint

$f(P) = 1^2 = 1$. Solve $x^y = 1$ for $x > 0$: either $x = 1$ or $y = 0$. The partial derivatives use the power rule in $x$ and $x^y\ln x$ in $y$.

## Solution

Level curve. $f(1,2) = 1^2 = 1$. For $x > 0$, $x^y = 1$ if and only if $y\ln x = 0$, that is $x = 1$ (any $y$) or $y = 0$ (any $x > 0$). So the level curve through $P$ is degenerate: the vertical line $x = 1$ together with the horizontal ray $y = 0$, $x > 0$. $P(1,2)$ lies on the vertical line.

Gradient. For $x > 0$,

$$f_x = y\,x^{y-1}, \qquad f_y = x^y\ln x,$$

so at $P(1,2)$:

$$\nabla f(1,2) = \left(2\cdot 1^1,\ 1^2 \cdot \ln 1\right) = (2, 0).$$

The gradient is horizontal, along the $y = 0$ branch of the level curve and normal to the $x = 1$ branch. The sketch shows it as an arrow starting at $P$.

![Level curve x^y = 1 (x = 1 and y = 0) with P(1,2) and gradient vector (2,0)](/diagrams/calc2-npc-lp-10-q33-fig1.svg)