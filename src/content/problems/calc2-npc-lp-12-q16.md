---
id: "calc2-npc-lp-12-q16"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 16
question_label: "A16"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y,z) = x + y + z, \qquad g(x,y,z) = x^{2} + y^{2} + z^{2} - 27$$

## Hint

The Lagrange equations force $x = y = z$, then the constraint fixes their value.

## Solution

The Lagrange system is

$$\langle 1, 1, 1 \rangle = \lambda \langle 2x, 2y, 2z \rangle, \qquad x^{2} + y^{2} + z^{2} = 27.$$

Thus $2x = 2y = 2z = \frac{1}{\lambda}$, so $x = y = z$. The constraint gives $3x^{2} = 27$, that is $x = \pm 3$.

- At $(3,3,3)$: $f = 9$ (maximum).
- At $(-3,-3,-3)$: $f = -9$ (minimum).

These are the global extrema because the sphere is compact and they are the only candidates.
