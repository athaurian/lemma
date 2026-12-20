---
id: "calc2-npc-lp-12-q19"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 19
question_label: "A19"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q19.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y,z) = x^{2} + y^{2} + z^{2}, \qquad g(x,y,z) = 2x - y + 2z - 6$$

## Hint

Same as the previous plane problem: minimize a squared distance.

## Solution

The Lagrange system is

$$\langle 2x, 2y, 2z \rangle = \lambda \langle 2, -1, 2 \rangle, \qquad 2x - y + 2z = 6.$$

So $x = \lambda$, $y = -\frac{\lambda}{2}$, $z = \lambda$. Substituting,

$$2\lambda + \frac{\lambda}{2} + 2\lambda = 6 \implies \frac{9\lambda}{2} = 6 \implies \lambda = \frac{4}{3},$$

hence $(x,y,z) = \left(\frac{4}{3}, -\frac{2}{3}, \frac{4}{3}\right)$ and

$$f = \frac{16}{9} + \frac{4}{9} + \frac{16}{9} = \frac{36}{9} = 4.$$

The plane is at distance $\frac{6}{\sqrt{4 + 1 + 4}} = 2$ from the origin, so the minimum of the squared distance is $4$. No maximum exists.
