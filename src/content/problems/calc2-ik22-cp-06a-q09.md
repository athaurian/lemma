---
id: "calc2-ik22-cp-06a-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 9
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah domain dan sketsakan fungsi berikut

$$f(x,y) = \frac{\sqrt{y-x^{2}}}{1-x^{2}}$$

## Hint

The radicand must be non-negative, and the denominator must not be zero.

## Solution

The numerator requires $y-x^{2} \ge 0$, that is $y \ge x^{2}$. The denominator forbids $x = \pm 1$. The domain is the region on or above the parabola $y = x^{2}$, with the vertical lines $x = -1$ and $x = 1$ removed.

![Domain of f(x,y)=sqrt(y-x^2)/(1-x^2): above the parabola y=x^2, excluding x=-1 and x=1](/diagrams/calc2-ik22-cp-06a-q09-fig1.svg)
