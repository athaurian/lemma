---
id: "calc2-ik22-cp-06a-q16"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 16
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q16.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah semua turunan parsial kedua dari fungsi berikut.

$$f(x,y) = \sin^{2}(mx + ny)$$

## Hint

Use $\sin^{2}\theta = \frac{1-\cos 2\theta}{2}$ or the chain rule with the double-angle identity.

## Solution

Write $f = \frac{1-\cos(2mx+2ny)}{2}$. Then

$$f_{x} = m\sin(2mx+2ny), \qquad f_{y} = n\sin(2mx+2ny).$$

Differentiating again:

$$f_{xx} = 2m^{2}\cos(2mx+2ny),$$

$$f_{xy} = 2mn\cos(2mx+2ny) = f_{yx},$$

$$f_{yy} = 2n^{2}\cos(2mx+2ny).$$
