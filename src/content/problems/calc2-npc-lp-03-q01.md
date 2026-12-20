---
id: "calc2-npc-lp-03-q01"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{2} \frac{1}{(x-1)^{2/3}} \, dx$$

## Hint

The integrand has an infinite discontinuity at $x=1$ inside the interval. Split the integral there and test each piece.

## Solution

The integrand blows up at $x=1$, so write

$$\int_{0}^{2} \frac{dx}{(x-1)^{2/3}} = \int_{0}^{1} \frac{dx}{(x-1)^{2/3}} + \int_{1}^{2} \frac{dx}{(x-1)^{2/3}}.$$

Near $x=1$ the integrand behaves like $|x-1|^{-2/3}$, and $\int_{0}^{1} t^{-p}\,dt$ converges exactly when $p<1$. Since $p=\frac{2}{3}<1$, both pieces converge.

With $F(x)=3(x-1)^{1/3}$, interpreted as the real cube root,

$$\int_{0}^{1} \frac{dx}{(x-1)^{2/3}} = \lim_{b \to 1^{-}} F(b) - F(0) = 0 - 3(-1) = 3,$$

$$\int_{1}^{2} \frac{dx}{(x-1)^{2/3}} = F(2) - \lim_{a \to 1^{+}} F(a) = 3 - 0 = 3.$$

Therefore the integral is convergent and

$$\int_{0}^{2} \frac{1}{(x-1)^{2/3}} \, dx = 6.$$
