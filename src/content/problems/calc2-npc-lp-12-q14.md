---
id: "calc2-npc-lp-12-q14"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 14
question_label: "A14"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "The source prints the constraint as \"g(x,y) = x^2 + y^2 -\" with the constant term missing. It is carried as a parameter c and the missing term is marked [ILLEGIBLE]. The problem is solved for general c > 0 instead of a numeric answer."
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y) = x^{2}y, \qquad g(x,y) = x^{2} + y^{2} - \text{[ILLEGIBLE]}$$

[ILLEGIBLE: LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf, page 1 - the constant term of the constraint $g$ is missing from the source]

## Hint

Carry the missing constant as $c$, so $g(x,y) = x^{2} + y^{2} - c$, and solve the Lagrange system in terms of $c$.

## Solution

The printed constraint ends at the minus sign, so write $g(x,y) = x^{2} + y^{2} - c$ with $c > 0$ as a parameter. The Lagrange system is

$$\langle 2xy, x^{2} \rangle = \lambda \langle 2x, 2y \rangle, \qquad x^{2} + y^{2} = c.$$

The first equation, $2xy = 2\lambda x$, gives $x(y - \lambda) = 0$.

- If $x = 0$, then $y^{2} = c$ and $f = 0$.
- If $x \neq 0$, then $\lambda = y$ and the second equation becomes $x^{2} = 2y^{2}$. Combined with $x^{2} + y^{2} = c$ this gives $3y^{2} = c$, so $y = \pm\sqrt{\frac{c}{3}}$ and $x^{2} = \frac{2c}{3}$.

At the non-trivial candidates,

$$f = x^{2}y = \frac{2c}{3} \cdot \left(\pm\sqrt{\frac{c}{3}}\right) = \pm\frac{2c^{3/2}}{3\sqrt{3}}.$$

The circle is compact, so these candidates include the global extrema. For $c > 0$,

$$\text{maximum } \frac{2c^{3/2}}{3\sqrt{3}} \text{ at } \left(\pm\sqrt{\frac{2c}{3}}, \sqrt{\frac{c}{3}}\right), \qquad \text{minimum } -\frac{2c^{3/2}}{3\sqrt{3}} \text{ at } \left(\pm\sqrt{\frac{2c}{3}}, -\sqrt{\frac{c}{3}}\right).$$

The answers are stated in terms of $c$ because the printed constant is missing and cannot be recovered from the source.
