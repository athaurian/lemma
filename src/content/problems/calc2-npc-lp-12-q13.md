---
id: "calc2-npc-lp-12-q13"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 13
question_label: "A13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q13.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y) = 3x + 4y, \qquad g(x,y) = x^{2} + y^{2} - 25$$

## Hint

The gradient of $f$ is constant, so the Lagrange equations determine the direction of $(x,y)$ first.

## Solution

The Lagrange system is

$$\langle 3, 4 \rangle = \lambda \langle 2x, 2y \rangle, \qquad x^{2} + y^{2} = 25.$$

Hence $x = \frac{3}{2\lambda}$ and $y = \frac{2}{\lambda}$. Substituting into the constraint,

$$\frac{9}{4\lambda^{2}} + \frac{4}{\lambda^{2}} = 25 \implies \frac{25}{4\lambda^{2}} = 25 \implies \lambda^{2} = \frac{1}{4},$$

so $\lambda = \pm\frac{1}{2}$.

- $\lambda = \frac{1}{2}$: $(x,y) = (3,4)$ and $f = 9 + 16 = 25$.
- $\lambda = -\frac{1}{2}$: $(x,y) = (-3,-4)$ and $f = -9 - 16 = -25$.

Since $f$ is continuous on the compact circle, these are the global extrema: maximum $25$ at $(3,4)$ and minimum $-25$ at $(-3,-4)$.
