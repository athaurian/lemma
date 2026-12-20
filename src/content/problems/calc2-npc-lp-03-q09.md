---
id: "calc2-npc-lp-03-q09"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 3: Integral Tak Wajar (Infinite Integrands) (Kalkulus 2)"
paper_slug: "calc2-npc-lp-03"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-03-q09.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP03 - Integral Tak Wajar (Infinite Integrands).pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukanlah apakah hasil integral di bawah convergent atau divergent. Jika convergent, hitung nilai integralnya.

$$\int_{0}^{3} \frac{1}{9-x^{2}} \, dx$$

## Hint

Factor $9-x^{2}$ and compare with $\int \frac{dx}{3-x}$ near the upper endpoint.

## Solution

$$9-x^{2} = (3-x)(3+x),$$

so the integrand has an infinite discontinuity at $x=3$. Near $x=3$,

$$\frac{1}{(3-x)(3+x)} \sim \frac{1}{6(3-x)}.$$

This is a $p=1$ singularity, so the integral is divergent. The antiderivative $\frac{1}{6}\ln\left|\frac{x+3}{x-3}\right|$ has limit $+\infty$ as $x \to 3^{-}$, which confirms the divergence.
