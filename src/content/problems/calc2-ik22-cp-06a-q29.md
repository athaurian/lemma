---
id: "calc2-ik22-cp-06a-q29"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 29
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Tentukan himpunan titik dimana fungsi berikut kontinu.

$$G(x,y) = \ln(x^{2}+y^{2}-4)$$

## Hint

A composition is continuous wherever the inner function takes values in the domain of the outer one.

## Solution

The outer function $\ln$ is continuous on $(0,\infty)$, and the inner function $x^{2}+y^{2}-4$ is a polynomial, so it is continuous everywhere. The composition is continuous exactly where the inner function takes values in $(0,\infty)$:

$$x^{2}+y^{2}-4 > 0 \iff x^{2}+y^{2} > 4.$$

So $G$ is continuous on $\{(x,y) : x^{2}+y^{2} > 4\}$, the exterior of the circle of radius $2$ centered at the origin.
