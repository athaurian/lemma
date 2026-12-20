---
id: "calc2-npc-lp-12-q22"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q22.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (3xy^{2} - 2xy + y^{2})\,dA, \qquad R = \{(x,y): 1 \le x \le 3,\ 0 \le y \le 2\}$$

## Hint

Integrate in $y$ first, treating $x$ as a constant.

## Solution

Set up the iterated integral:

$$\iint_R (3xy^{2} - 2xy + y^{2})\,dA = \int_1^3\int_0^2 (3xy^{2} - 2xy + y^{2})\,dy\,dx.$$

The inner integral is

$$\int_0^2 (3xy^{2} - 2xy + y^{2})\,dy = \left[xy^{3} - xy^{2} + \frac{y^{3}}{3}\right]_{0}^{2} = 8x - 4x + \frac{8}{3} = 4x + \frac{8}{3}.$$

Then

$$\int_1^3 \left(4x + \frac{8}{3}\right)dx = \left[2x^{2} + \frac{8}{3}x\right]_{1}^{3} = (18 - 2) + \frac{8}{3}(3 - 1) = 16 + \frac{16}{3} = \boxed{\frac{64}{3}}.$$
