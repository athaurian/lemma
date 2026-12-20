---
id: "calc2-npc-lp-12-q12"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q12.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y) = x^{2} + 2y^{2}, \qquad g(x,y) = x + y - 6$$

## Hint

Eliminate $\lambda$ to relate $x$ and $y$, then use the constraint. Completing the square shows which extremum you found.

## Solution

The Lagrange system is

$$\langle 2x, 4y \rangle = \lambda \langle 1, 1 \rangle, \qquad x + y = 6.$$

So $2x = \lambda = 4y$, which gives $x = 2y$. Substituting into the constraint, $3y = 6$, so $y = 2$ and $x = 4$. At this point

$$f(4,2) = 16 + 8 = 24.$$

To classify it, eliminate $x = 6 - y$:

$$f = (6 - y)^{2} + 2y^{2} = 3y^{2} - 12y + 36 = 3(y - 2)^{2} + 24 \ge 24.$$

So $24$ is the global minimum, attained at $(4,2)$. The function grows without bound along the line, so no maximum exists.
