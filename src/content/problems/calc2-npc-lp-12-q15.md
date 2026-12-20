---
id: "calc2-npc-lp-12-q15"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 15
question_label: "A15"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q15.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y) = x^{2} + y^{2}, \qquad g(x,y) = 2x + y - 10$$

## Hint

Interpret $f$ as the squared distance from the origin and minimize it over the line.

## Solution

The Lagrange system is

$$\langle 2x, 2y \rangle = \lambda \langle 2, 1 \rangle, \qquad 2x + y = 10.$$

So $2x = 2\lambda$ and $2y = \lambda$, which gives $x = \lambda$ and $y = \frac{\lambda}{2}$. Substituting into the constraint,

$$2\lambda + \frac{\lambda}{2} = 10 \implies \frac{5\lambda}{2} = 10 \implies \lambda = 4.$$

Hence $(x,y) = (4,2)$ and

$$f(4,2) = 16 + 4 = 20.$$

Geometrically, $f$ is the squared distance from the origin and $2x + y = 10$ is a line at distance $\frac{10}{\sqrt{5}}$ from it, so $f_{\min} = \frac{100}{5} = 20$. No maximum exists, since the line is unbounded.
