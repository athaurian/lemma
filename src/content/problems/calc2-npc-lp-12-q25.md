---
id: "calc2-npc-lp-12-q25"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 12: Turunan, Berarah, Lagrange Multiplier, and Double Integral"
paper_slug: "calc2-npc-lp-12"
question_number: 25
question_label: "B5"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-12-q25.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP12 - Turunan Berarah, Lagrange Multiplier and Double Integral.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung integral lipat berikut pada daerah segi empat yang diberikan.

$$\iint_R (x+y)^{3}\,dA, \qquad R = \{(x,y): 0 \le x \le 4,\ 0 \le y \le 1\}$$

## Hint

Integrate in $y$ first, so the inner antiderivative is $\frac{(x+y)^{4}}{4}$.

## Solution

$$\iint_R (x+y)^{3}\,dA = \int_0^4\int_0^1 (x+y)^{3}\,dy\,dx.$$

The inner integral is

$$\int_0^1 (x+y)^{3}\,dy = \left[\frac{(x+y)^{4}}{4}\right]_{y=0}^{y=1} = \frac{(x+1)^{4} - x^{4}}{4}.$$

Then

$$\int_0^4 \frac{(x+1)^{4} - x^{4}}{4}\,dx = \left[\frac{(x+1)^{5}}{20} - \frac{x^{5}}{20}\right]_{0}^{4} = \frac{(5^{5} - 1) - (4^{5} - 0)}{20}.$$

With $5^{5} = 3125$ and $4^{5} = 1024$,

$$\frac{3124 - 1024}{20} = \frac{2100}{20} = \boxed{105}.$$
