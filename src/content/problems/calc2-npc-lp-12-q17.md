---
id: "calc2-npc-lp-12-q17"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 17
question_label: "A17"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y,z) = x^{2} + y^{2} + z^{2}, \qquad g(x,y,z) = x + 2y + 2z - 9$$

## Hint

This is the squared distance to the origin minimized over a plane.

## Solution

The Lagrange system is

$$\langle 2x, 2y, 2z \rangle = \lambda \langle 1, 2, 2 \rangle, \qquad x + 2y + 2z = 9.$$

So $x = \frac{\lambda}{2}$, $y = \lambda$, $z = \lambda$. Substituting,

$$\frac{\lambda}{2} + 2\lambda + 2\lambda = 9 \implies \frac{9\lambda}{2} = 9 \implies \lambda = 2,$$

hence $(x,y,z) = (1,2,2)$ and

$$f(1,2,2) = 1 + 4 + 4 = 9.$$

Geometrically, $f$ is the squared distance from the origin and the plane is at distance $\frac{9}{\sqrt{1 + 4 + 4}} = 3$, so the minimum is $3^{2} = 9$. No maximum exists, since the plane is unbounded.
