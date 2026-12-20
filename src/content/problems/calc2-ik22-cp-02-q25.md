---
id: "calc2-ik22-cp-02-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 25
question_label: "5"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q25.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-1}^{4} x^{-4}\,dx$$

## Hint

The singularity is at $x = 0$, and the exponent satisfies $4 \ge 1$.

## Solution

The integrand $x^{-4}$ is unbounded at $x = 0$, which lies inside $[-1, 4]$. On $(0,4]$,

$$\int_{a}^{4} x^{-4}\,dx = \left[-\frac{1}{3x^{3}}\right]_{a}^{4} = -\frac{1}{3\cdot 64} + \frac{1}{3a^{3}},$$

which is unbounded as $a \to 0^{+}$. The integral diverges to $+\infty$.
