---
id: "calc2-npc-lp-12-q18"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q18.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y,z) = xyz, \qquad g(x,y,z) = x + y + z - 12, \qquad x, y, z > 0$$

## Hint

The Lagrange equations give $x = y = z$. AM-GM confirms the extremum.

## Solution

The Lagrange system is

$$\langle yz, xz, xy \rangle = \lambda \langle 1, 1, 1 \rangle, \qquad x + y + z = 12.$$

So $yz = xz = xy = \lambda$. From $yz = xz$ with $z > 0$ we get $x = y$, and from $xz = xy$ with $x > 0$ we get $y = z$. Hence $x = y = z = 4$ and

$$f(4,4,4) = 64.$$

By AM-GM, for $x,y,z > 0$,

$$xyz \le \left(\frac{x+y+z}{3}\right)^{3} = 4^{3} = 64,$$

so $64$ is the maximum. On the open region $x,y,z > 0$ the minimum is not attained, since $xyz \to 0$ as $x \to 0$.
