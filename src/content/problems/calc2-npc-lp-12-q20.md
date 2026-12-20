---
id: "calc2-npc-lp-12-q20"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 20
question_label: "A20"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q20.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The only extremum is a minimum ($96$ at $(4,4,4)$). $f$ is unbounded above on $xyz = 64$, $x,y,z>0$, so no maximum exists."
---

## Problem

Gunakan Metode Pengali Lagrange untuk menentukan nilai ekstrem fungsi berikut terhadap kendala yang diberikan, dimana persamaan kendalanya adalah $g = 0$.

$$f(x,y,z) = 2xy + 2xz + 2yz, \qquad g(x,y,z) = xyz - 64, \qquad x, y, z > 0$$

## Hint

Multiply each Lagrange equation by the variable it lacks to see that $x = y = z$. AM-GM then identifies the extremum.

## Solution

The Lagrange system is

$$2\langle y + z, x + z, x + y \rangle = \lambda \langle yz, xz, xy \rangle, \qquad xyz = 64.$$

Multiplying the three equations respectively by $x$, $y$, $z$ gives the same right-hand side $\lambda xyz$ in all three, so

$$x(y + z) = y(x + z) = z(x + y).$$

From the first equality, $xy + xz = xy + yz$, so $xz = yz$ and $x = y$ (as $z > 0$). Similarly $y = z$. Hence $x = y = z$ and the constraint gives $x = y = z = 4$, with

$$f(4,4,4) = 2 \cdot 16 + 2 \cdot 16 + 2 \cdot 16 = 96.$$

By AM-GM applied to $xy$, $xz$, $yz$,

$$xy + xz + yz \ge 3\sqrt[3]{(xyz)^{2}} = 3 \cdot 64^{2/3} = 48,$$

so $f \ge 96$, which makes $96$ the global minimum. No maximum exists. For example, along $x = t$, $y = z = \frac{8}{\sqrt{t}}$ (which keeps $xyz = 64$),

$$f = 2xy + 2xz + 2yz = 32\sqrt{t} + \frac{128}{t} \to \infty \quad \text{as } t \to 0^{+}.$$
