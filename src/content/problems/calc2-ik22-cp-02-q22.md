---
id: "calc2-ik22-cp-02-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 22
question_label: "2"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{\infty} x\left(x^{2}+4\right)^{-1}\,dx$$

## Hint

Check the two tails separately. The antiderivative $\frac{1}{2}\ln\left(x^{2}+4\right)$ is unbounded.

## Solution

This integral is improper at both ends. On the right,

$$\int_{0}^{b} \frac{x}{x^{2}+4}\,dx = \left[\frac{1}{2}\ln\left(x^{2}+4\right)\right]_{0}^{b} = \frac{1}{2}\ln\left(b^{2}+4\right) - \frac{1}{2}\ln 4 \to \infty,$$

so the right tail diverges and the integral over $(-\infty, \infty)$ diverges. The left tail diverges in the same way. The integrand is odd, so the Cauchy principal value is $0$, but that is not the value of the improper integral.
