---
id: "calc2-ik22-cp-02-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Indeterminate Forms & Improper Integrals"
paper_slug: "calc2-ik22-cp-02"
question_number: 3
question_label: "3"
points: null
language: "id"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-02-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP02 - Indeterminate Forms & Improper Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Carilah nilai limit dari:

$$\lim_{x \to 1} \left(2x - e^{\frac{x-1}{5}}\right)^{\frac{5}{x-1}}$$

## Hint

This is a $1^{\infty}$ form. Take the logarithm and set $u = \frac{x-1}{5}$ before expanding.

## Solution

As $x \to 1$ the base $\to 2 - 1 = 1$ and the exponent $\to \infty$, so the form is $1^{\infty}$. Let

$$L = \lim_{x \to 1} \left(2x - e^{\frac{x-1}{5}}\right)^{\frac{5}{x-1}}.$$

Take logarithms and set $u = \frac{x-1}{5}$, so $x = 1 + 5u$ and $u \to 0$:

$$\ln L = \lim_{u \to 0} \frac{1}{u} \ln\left(2 + 10u - e^{u}\right).$$

Using $e^{u} = 1 + u + \frac{u^{2}}{2} + O(u^{3})$,

$$2 + 10u - e^{u} = 1 + 9u + O(u^{2}),$$

so

$$\ln L = \lim_{u \to 0} \frac{\ln\left(1 + 9u + O(u^{2})\right)}{u} = 9.$$

Hence $L = e^{9}$.
