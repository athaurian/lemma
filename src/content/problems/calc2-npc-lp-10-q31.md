---
id: "calc2-npc-lp-10-q31"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 31
question_label: "B13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q31.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = y - x^2, \qquad P(2, 5)$$

## Hint

$f(P) = 5 - 4 = 1$, so the level curve is a parabola. The gradient is $(-2x, 1)$.

## Solution

Level curve. $f(2,5) = 5 - 4 = 1$, so the level curve through $P$ is

$$y - x^2 = 1 \quad\Longleftrightarrow\quad y = x^2 + 1,$$

a parabola opening upward with vertex $(0,1)$ that passes through $P(2,5)$.

Gradient. $f_x = -2x$, $f_y = 1$, so

$$\nabla f(2,5) = (-4, 1).$$

The gradient is normal to the parabola at $P$ and points toward increasing $f$ (up and to the left). The sketch shows it as an arrow starting at $P$.

![Level curve y = x^2 + 1 through P(2,5) with gradient vector (-4,1)](/diagrams/calc2-npc-lp-10-q31-fig1.svg)