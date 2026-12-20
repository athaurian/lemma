---
id: "calc2-npc-lp-10-q35"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 35
question_label: "B17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q35.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 3)"
rubric_files: []
has_diagram: true
audit_notes:
  - "P(3,4) lies on the boundary circle f=0 where the gradient does not exist, and the entry explains this and gives the level-curve normal direction."
---

## Problem

Bagian B

Untuk permukaan $z = f(x,y)$ berikut, tentukan persamaan kurva ketinggian (level curve) yang melalui titik $P$, dan sketsakan. Tentukan vektor gradien dari permukaan tersebut di $P$, dan gambarkan gradien dengan titik awalnya di $P$.

$$f(x,y) = \sqrt{25 - x^2 - y^2}, \qquad P(3, 4)$$

## Hint

$f(P) = \sqrt{25 - 9 - 16} = 0$, so $P$ lies on the boundary of the domain. Beware: the gradient formula has $\sqrt{25-x^2-y^2}$ in the denominator.

## Solution

Level curve. $f(3,4) = \sqrt{25 - 9 - 16} = 0$, so the level curve through $P$ is

$$\sqrt{25 - x^2 - y^2} = 0 \quad\Longleftrightarrow\quad x^2 + y^2 = 25,$$

the circle of radius $5$ centered at the origin (the boundary of the domain disk). $P(3,4)$ lies on it.

Gradient. For points inside the circle,

$$f_x = \frac{-x}{\sqrt{25 - x^2 - y^2}}, \qquad f_y = \frac{-y}{\sqrt{25 - x^2 - y^2}},$$

and the denominator tends to $0$ as $(x,y) \to P$ from inside. Hence the gradient at $P$ is not defined: $f$ is not differentiable at the boundary point, and the partial derivatives become unbounded. What is well defined is the direction normal to the level curve, given by the radial vector $(3,4)$. Moving inward from $P$, $f$ increases, so the gradient direction is $-(3,4)$, pointing toward the origin. The sketch draws an arrow from $P$ in that inward direction. Its length is not to scale because $|\nabla f|$ is unbounded at $P$.

![Level curve x^2 + y^2 = 25 through P(3,4) with inward normal direction -(3,4)](/diagrams/calc2-npc-lp-10-q35-fig1.svg)