---
id: "calc2-ik22-cp-06a-q36"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 36
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q36.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient vector persamaan berikut di titik $p$ kemudian carilah persamaan tangent plane di titik $p$

$$f(x,y) = x^{2}y - xy^{2}$$

$$p = (-2, 3)$$

## Hint

The gradient at $p$ is the normal of the tangent plane to $z = f(x,y)$.

## Solution

First compute the gradient:

$$\nabla f = (2xy - y^{2},\, x^{2} - 2xy).$$

At $p = (-2,3)$:

$$\nabla f(-2,3) = (-12-9,\, 4+12) = (-21,\, 16).$$

The function value is

$$f(-2,3) = 4\cdot 3 - (-2)\cdot 9 = 30.$$

The tangent plane is

$$z - 30 = -21(x+2) + 16(y-3),$$

that is

$$z = -21x + 16y - 60.$$
