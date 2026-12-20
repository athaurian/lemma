---
id: "calc2-npc-lp-10-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 10: Fungsi Peubah Banyak (Kalkulus 2)"
paper_slug: "calc2-npc-lp-10"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-10-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP10 - Fungsi Peubah Banyak.pdf (p. 1)"
rubric_files: []
has_diagram: true
---

## Problem

Bagian A

Tentukan persamaan kurva ketinggian (level curve) dan sketsakan peta kontur (contour map) dari fungsi tersebut untuk nilai-nilai $z = c$ yang diberikan.

$$f(x,y) = \frac{x}{y^2}, \qquad c = \{-2, -1, 1, 2\}$$

## Hint

Set $\dfrac{x}{y^2} = c$ and solve for $x$. Remember that $y = 0$ is not in the domain of $f$.

## Solution

The domain is $y \neq 0$. Setting $f(x,y) = c$ and multiplying by $y^2 > 0$,

$$\frac{x}{y^2} = c \quad\Longrightarrow\quad x = c\,y^2, \qquad y \neq 0.$$

These are parabolas with vertex at the origin and horizontal axis: opening to the right for $c > 0$ and to the left for $c < 0$. The larger $|c|$ is, the wider the parabola:

- $c = 1$: $x = y^2$
- $c = 2$: $x = 2y^2$
- $c = -1$: $x = -y^2$
- $c = -2$: $x = -2y^2$

The vertex $(0,0)$ itself is not on any level curve because $y = 0$ is excluded from the domain, so the curves are the parabolas with that single point removed. The contour map is the four parabolas, symmetric with respect to the $x$-axis.

![Contour map of f(x,y) = x/y^2 for c = -2, -1, 1, 2](/diagrams/calc2-npc-lp-10-q04-fig1.svg)