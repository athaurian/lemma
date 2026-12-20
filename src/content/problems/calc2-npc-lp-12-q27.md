---
id: "calc2-npc-lp-12-q27"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 27
question_label: "B7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q27.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (x^{2} - y^{2})\,dA, \qquad R = \{(x,y): -2 \le x \le 2,\ -1 \le y \le 1\}$$

## Hint

The region and the integrand are both symmetric in $x$ and in $y$, so integrate the two terms separately.

## Solution

$$\iint_R (x^{2} - y^{2})\,dA = \int_{-2}^{2}\int_{-1}^{1} (x^{2} - y^{2})\,dy\,dx.$$

The inner integral is

$$\int_{-1}^{1} (x^{2} - y^{2})\,dy = \left[x^{2}y - \frac{y^{3}}{3}\right]_{-1}^{1} = \left(x^{2} - \frac{1}{3}\right) - \left(-x^{2} + \frac{1}{3}\right) = 2x^{2} - \frac{2}{3}.$$

Then

$$\int_{-2}^{2} \left(2x^{2} - \frac{2}{3}\right)dx = \left[\frac{2x^{3}}{3} - \frac{2x}{3}\right]_{-2}^{2} = 2\left(\frac{8}{3} - \frac{2}{3}\right) = 2 \cdot 2 = \boxed{8}.$$

Equivalently, $\iint_R x^{2} = \frac{16}{3} \cdot 2 = \frac{32}{3}$ and $\iint_R y^{2} = 4 \cdot \frac{2}{3} = \frac{8}{3}$, whose difference is $8$.
