---
id: "calc2-ik22-cp-02-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 37
question_label: "17"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q37.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{0}^{9} \frac{1}{\sqrt[3]{x-1}}\,dx$$

## Hint

An antiderivative is $\frac{3}{2}(x-1)^{\frac{2}{3}}$. Split the integral at $x = 1$.

## Solution

The integrand is unbounded at $x = 1$, inside $[0, 9]$. Split the integral there. An antiderivative is $\frac{3}{2}(x-1)^{\frac{2}{3}}$:

$$\int_{0}^{1} \frac{dx}{\sqrt[3]{x-1}} = \left[\frac{3}{2}(x-1)^{\frac{2}{3}}\right]_{0}^{1} = 0 - \frac{3}{2} = -\frac{3}{2},$$

$$\int_{1}^{9} \frac{dx}{\sqrt[3]{x-1}} = \left[\frac{3}{2}(x-1)^{\frac{2}{3}}\right]_{1}^{9} = \frac{3}{2}\cdot 4 - 0 = 6.$$

Both pieces converge, so the integral converges to $6 - \frac{3}{2} = \frac{9}{2}$.
