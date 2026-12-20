---
id: "calc2-ik22-cp-02-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 38
question_label: "18"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q38.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{0}^{3} \frac{1}{x^{2}-6x+5}\,dx$$

## Hint

Use $x^{2}-6x+5 = (x-1)(x-5)$ and partial fractions. The singularity at $1$ is logarithmic.

## Solution

The integrand has a singularity at $x = 1$ inside $[0, 3]$. Factor $x^{2}-6x+5 = (x-1)(x-5)$ and use partial fractions:

$$\frac{1}{(x-1)(x-5)} = -\frac{1}{4}\cdot\frac{1}{x-1} + \frac{1}{4}\cdot\frac{1}{x-5}.$$

An antiderivative is $F(x) = -\frac{1}{4}\ln\left|x-1\right| + \frac{1}{4}\ln\left|x-5\right|$. As $x \to 1$ from either side, $-\frac{1}{4}\ln\left|x-1\right| \to +\infty$, so neither one-sided integral at $1$ is finite:

$$\int_{0}^{1} = +\infty, \qquad \int_{1}^{3} = -\infty.$$

The integral diverges.
