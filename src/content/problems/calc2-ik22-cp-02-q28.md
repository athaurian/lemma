---
id: "calc2-ik22-cp-02-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 28
question_label: "8"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q28.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{0} \frac{1}{3-4x}\,dx$$

## Hint

An antiderivative is $-\frac{1}{4}\ln\left|3-4x\right|$. Take the lower bound to $-\infty$.

## Solution

An antiderivative is $-\frac{1}{4}\ln\left|3-4x\right|$. Then

$$\int_{-b}^{0} \frac{1}{3-4x}\,dx = \left[-\frac{1}{4}\ln\left|3-4x\right|\right]_{-b}^{0} = -\frac{1}{4}\ln 3 + \frac{1}{4}\ln\left(3+4b\right),$$

which is unbounded as $b \to \infty$. The integral diverges to $+\infty$.
