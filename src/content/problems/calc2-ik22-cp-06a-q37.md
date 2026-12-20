---
id: "calc2-ik22-cp-06a-q37"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 37
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q37.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient vector persamaan berikut di titik $p$ kemudian carilah persamaan tangent plane di titik $p$

$$f(x,y) = x^{3}y + 3xy$$

$$p = (2, -2)$$

## Hint

Evaluate the gradient and the function at $p$, then write the plane through the point.

## Solution

The gradient is

$$\nabla f = (3x^{2}y + 3y,\, x^{3} + 3x).$$

At $p = (2,-2)$:

$$\nabla f(2,-2) = (-24-6,\, 8+6) = (-30,\, 14).$$

The function value is

$$f(2,-2) = 8(-2) + 3(2)(-2) = -28.$$

The tangent plane is

$$z + 28 = -30(x-2) + 14(y+2),$$

that is

$$z = -30x + 14y + 60.$$
