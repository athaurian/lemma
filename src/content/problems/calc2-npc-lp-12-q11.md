---
id: "calc2-npc-lp-12-q11"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 11
question_label: "A11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q11.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y) = xy, \qquad g(x,y) = x^{2} + y^{2} - 25$$

## Hint

Set $\nabla f = \lambda \nabla g$ together with the constraint, and split into the cases $y = x$ and $y = -x$.

## Solution

The Lagrange system $\nabla f = \lambda \nabla g$ is

$$\langle y, x \rangle = \lambda \langle 2x, 2y \rangle, \qquad x^{2} + y^{2} = 25.$$

That is $y = 2\lambda x$ and $x = 2\lambda y$. Multiplying the first by $y$ and the second by $x$ gives $xy = 2\lambda x^{2} = 2\lambda y^{2}$, so $x^{2} = y^{2}$. The case $\lambda = 0$ would force $x = y = 0$, which violates the constraint. Thus $y = x$ or $y = -x$.

- If $y = x$, then $2x^{2} = 25$, so $x = \pm\frac{5}{\sqrt{2}}$ and $f = x^{2} = \frac{25}{2}$.
- If $y = -x$, then $x^{2} = \frac{25}{2}$ and $f = -x^{2} = -\frac{25}{2}$, at $\left(\frac{5}{\sqrt{2}}, -\frac{5}{\sqrt{2}}\right)$ and $\left(-\frac{5}{\sqrt{2}}, \frac{5}{\sqrt{2}}\right)$.

The circle is compact, so these candidates include the global extrema:

$$\text{maximum } \frac{25}{2} \text{ at } \left(\frac{5}{\sqrt{2}}, \frac{5}{\sqrt{2}}\right), \left(-\frac{5}{\sqrt{2}}, -\frac{5}{\sqrt{2}}\right), \qquad \text{minimum } -\frac{25}{2} \text{ at } \left(\frac{5}{\sqrt{2}}, -\frac{5}{\sqrt{2}}\right), \left(-\frac{5}{\sqrt{2}}, \frac{5}{\sqrt{2}}\right).$$
