---
id: "calc2-npc-lp-12-q28"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q28.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (xy + e^{x+y})\,dA, \qquad R = \{(x,y): 0 \le x \le \ln 2,\ 0 \le y \le \ln 3\}$$

## Hint

Split into $\iint xy\,dA + \iint e^{x}e^{y}\,dA$ and use that each piece separates.

## Solution

Split the integral:

$$\iint_R (xy + e^{x+y})\,dA = \iint_R xy\,dA + \iint_R e^{x}e^{y}\,dA.$$

For the first piece,

$$\iint_R xy\,dA = \left(\int_0^{\ln 2} x\,dx\right)\left(\int_0^{\ln 3} y\,dy\right) = \frac{(\ln 2)^{2}}{2} \cdot \frac{(\ln 3)^{2}}{2} = \frac{(\ln 2)^{2}(\ln 3)^{2}}{4}.$$

For the second,

$$\iint_R e^{x}e^{y}\,dA = \left(e^{\ln 2} - 1\right)\left(e^{\ln 3} - 1\right) = (2 - 1)(3 - 1) = 2.$$

Therefore

$$\iint_R (xy + e^{x+y})\,dA = \boxed{\frac{(\ln 2)^{2}(\ln 3)^{2}}{4} + 2}.$$
