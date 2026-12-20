---
id: "calc2-ik22-cp-02-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 23
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q23.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Tentukanlah apakah integral dibawah converge atau diverge. Jika converge, hitung nilai integralnya.

$$\int_{-\infty}^{\infty} \operatorname{sech}(x)\,dx$$

## Hint

Write $\operatorname{sech}(x) = \frac{2e^{x}}{1+e^{2x}}$. An antiderivative is $2\arctan\left(e^{x}\right)$.

## Solution

Write $\operatorname{sech}(x) = \frac{2}{e^{x} + e^{-x}} = \frac{2e^{x}}{1 + e^{2x}}$. Then

$$\int \operatorname{sech}(x)\,dx = 2\arctan\left(e^{x}\right) + C.$$

Evaluate from $-\infty$ to $\infty$:

$$\int_{-\infty}^{\infty} \operatorname{sech}(x)\,dx = \lim_{b \to \infty} 2\arctan\left(e^{b}\right) - \lim_{a \to -\infty} 2\arctan\left(e^{a}\right) = 2\cdot\frac{\pi}{2} - 0 = \pi.$$

The integral converges to $\pi$.
