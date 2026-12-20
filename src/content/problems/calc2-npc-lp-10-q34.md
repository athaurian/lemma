---
id: "calc2-npc-lp-10-q34"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 34
question_label: "B16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q34.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = x^2 + y^2 - 4x, \qquad P(4, 3)$$

## Hint

$f(P) = 9$. Complete the square in $x$ to recognize a circle. The gradient is $(2x - 4, 2y)$.

## Solution

Level curve. $f(4,3) = 16 + 9 - 16 = 9$, so the level curve through $P$ is

$$x^2 - 4x + y^2 = 9 \quad\Longleftrightarrow\quad (x - 2)^2 + y^2 = 13,$$

a circle centered at $(2,0)$ with radius $\sqrt{13}$. $P(4,3)$ satisfies $(4-2)^2 + 3^2 = 4 + 9 = 13$, so it lies on the circle.

Gradient. $f_x = 2x - 4$, $f_y = 2y$, so

$$\nabla f(4,3) = (4, 6).$$

The gradient is normal to the circle and points away from its center $(2,0)$. The sketch shows it as an arrow starting at $P$.

![Level curve (x-2)^2 + y^2 = 13 through P(4,3) with gradient vector (4,6)](/diagrams/calc2-npc-lp-10-q34-fig1.svg)