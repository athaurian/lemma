---
id: "calc2-ik22-cp-06a-q40"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 40
question_label: "10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q40.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan $w = T(x,y,z)$ tangent hyperplane di titik $p$

$$f(x,y,z) = xyz + x^{2}$$

$$p = (2, 0, -3)$$

## Hint

Same recipe as before, with three partial derivatives.

## Solution

The gradient is

$$\nabla f = (yz + 2x,\, xz,\, xy).$$

At $p = (2,0,-3)$:

$$\nabla f(2,0,-3) = (0+4,\, -6,\, 0) = (4,\, -6,\, 0).$$

The function value is

$$f(2,0,-3) = 0 + 4 = 4.$$

The tangent hyperplane is

$$w - 4 = 4(x-2) - 6y,$$

that is

$$w = 4x - 6y - 4.$$
