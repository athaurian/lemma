---
id: "calc2-ik22-cp-02-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 31
question_label: "11"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q31.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{\infty} xe^{-x^{2}}\,dx$$

## Hint

An antiderivative is $-\frac{1}{2}e^{-x^{2}}$. Check that each half converges separately.

## Solution

An antiderivative is $-\frac{1}{2}e^{-x^{2}}$. Each half converges separately:

$$\int_{0}^{\infty} xe^{-x^{2}}\,dx = \left[-\frac{1}{2}e^{-x^{2}}\right]_{0}^{\infty} = \frac{1}{2}, \qquad \int_{-\infty}^{0} xe^{-x^{2}}\,dx = \left[-\frac{1}{2}e^{-x^{2}}\right]_{-\infty}^{0} = -\frac{1}{2}.$$

Therefore the integral converges and equals $\frac{1}{2} - \frac{1}{2} = 0$.
