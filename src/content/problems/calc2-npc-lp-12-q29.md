---
id: "calc2-npc-lp-12-q29"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 29
question_label: "B9"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q29.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (4 - x^{2} - y^{2})\,dA, \qquad R = \{(x,y): -1 \le x \le 1,\ 0 \le y \le 2\}$$

## Hint

Integrate in $x$ first. The limits are symmetric, so the odd terms cancel.

## Solution

$$\iint_R (4 - x^{2} - y^{2})\,dA = \int_0^2\int_{-1}^{1} (4 - x^{2} - y^{2})\,dx\,dy.$$

The inner integral is

$$\int_{-1}^{1} (4 - x^{2} - y^{2})\,dx = \left[4x - \frac{x^{3}}{3} - xy^{2}\right]_{-1}^{1} = 8 - \frac{2}{3} - 2y^{2} = \frac{22}{3} - 2y^{2}.$$

Then

$$\int_0^2 \left(\frac{22}{3} - 2y^{2}\right)dy = \left[\frac{22}{3}y - \frac{2y^{3}}{3}\right]_{0}^{2} = \frac{44}{3} - \frac{16}{3} = \boxed{\frac{28}{3}}.$$
