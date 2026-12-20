---
id: "calc2-npc-lp-12-q21"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 21
question_label: "B1"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q21.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (x^{2} + 2xy + y^{2})\,dA, \qquad R = \{(x,y): 0 \le x \le 2,\ 1 \le y \le 3\}$$

## Hint

The integrand is $(x+y)^{2}$, and on a rectangle the order of integration is free.

## Solution

Since $x^{2} + 2xy + y^{2} = (x+y)^{2}$,

$$\iint_R (x+y)^{2}\,dA = \int_0^2\int_1^3 (x+y)^{2}\,dy\,dx.$$

The inner integral is

$$\int_1^3 (x+y)^{2}\,dy = \left[\frac{(x+y)^{3}}{3}\right]_{y=1}^{y=3} = \frac{(x+3)^{3} - (x+1)^{3}}{3}.$$

Then

$$\int_0^2 \frac{(x+3)^{3} - (x+1)^{3}}{3}\,dx = \left[\frac{(x+3)^{4} - (x+1)^{4}}{12}\right]_{0}^{2} = \frac{(5^{4} - 3^{4}) - (3^{4} - 1^{4})}{12}.$$

With $5^{4} = 625$ and $3^{4} = 81$,

$$\frac{625 - 81 - 81 + 1}{12} = \frac{464}{12} = \boxed{\frac{116}{3}}.$$
