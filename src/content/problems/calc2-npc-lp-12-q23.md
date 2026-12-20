---
id: "calc2-npc-lp-12-q23"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: true
audit_notes:
  - "The source cuts off the region after \"-1 <= y <=\" with a backtick glyph instead of a number. The upper limit is carried as b and the missing bound is marked [ILLEGIBLE]."
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R e^{x}(1+y^{2})\,dA, \qquad R = \{(x,y): 0 \le x \le \ln 2,\ -1 \le y \le \text{[ILLEGIBLE]}\}$$

[ILLEGIBLE: LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf, page 2 - the upper bound of $y$ is missing (a backtick is printed instead of a number)]

## Hint

The integrand factors as $e^{x} \cdot (1+y^{2})$ and the region is a rectangle, so the double integral is a product of two one-variable integrals.

## Solution

The upper bound of $y$ is missing in the source, so carry it as $b > -1$. Since the integrand is a product and the region is a rectangle,

$$\iint_R e^{x}(1+y^{2})\,dA = \left(\int_0^{\ln 2} e^{x}\,dx\right)\left(\int_{-1}^{b} (1+y^{2})\,dy\right).$$

The first factor is $e^{\ln 2} - 1 = 1$, and

$$\int_{-1}^{b} (1+y^{2})\,dy = \left[y + \frac{y^{3}}{3}\right]_{-1}^{b} = b + \frac{b^{3}}{3} + \frac{4}{3}.$$

Hence the integral equals $\frac{b^{3}}{3} + b + \frac{4}{3}$, which cannot be reduced to a number because $b$ is not printed. If the missing bound were $b = 1$, the value would be $\frac{8}{3}$.
