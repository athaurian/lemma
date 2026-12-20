---
id: "calc2-npc-lp-03-q05"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q05.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{3} \frac{1}{x-1} \, dx$$

## Hint

The integrand has an infinite discontinuity at $x=1$. Compare with $\int \frac{dx}{x}$.

## Solution

The integrand is unbounded at $x=1$, an interior point of $[0,3]$. On $[0,1)$ an antiderivative is $\ln|x-1|$, and

$$\int_{0}^{1} \frac{dx}{x-1} = \lim_{b \to 1^{-}} \ln|b-1| - \ln 1 = -\infty.$$

This is a $p=1$ singularity, so the integral is divergent.
