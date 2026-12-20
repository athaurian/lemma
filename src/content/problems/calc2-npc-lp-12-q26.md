---
id: "calc2-npc-lp-12-q26"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q26.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R \frac{x}{1+y^{2}}\,dA, \qquad R = \{(x,y): 0 \le x \le 4,\ 0 \le y \le 1\}$$

## Hint

The integrand separates as $x \cdot \frac{1}{1+y^{2}}$, and $\int \frac{dy}{1+y^{2}} = \arctan y$.

## Solution

The integrand is a product of a function of $x$ and a function of $y$, so

$$\iint_R \frac{x}{1+y^{2}}\,dA = \left(\int_0^4 x\,dx\right)\left(\int_0^1 \frac{dy}{1+y^{2}}\right).$$

The first factor is $\frac{x^{2}}{2}\Big|_0^4 = 8$, and the second is $\arctan y\Big|_0^1 = \frac{\pi}{4}$. Therefore

$$\iint_R \frac{x}{1+y^{2}}\,dA = 8 \cdot \frac{\pi}{4} = \boxed{2\pi}.$$
