---
id: "calc2-ik22-cp-06a-q39"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 39
question_label: "9"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q39.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan $w = T(x,y,z)$ tangent hyperplane di titik $p$

$$f(x,y,z) = 3x^{2} - 2y^{2} + xz^{2}$$

$$p = (1, 2, -1)$$

## Hint

Compute the three partials at $p$ and use $w = f(p) + \nabla f(p)\cdot(X-p)$.

## Solution

The gradient is

$$\nabla f = (6x + z^{2},\, -4y,\, 2xz).$$

At $p = (1,2,-1)$:

$$\nabla f(1,2,-1) = (6+1,\, -8,\, -2) = (7,\, -8,\, -2).$$

The function value is

$$f(1,2,-1) = 3 - 8 + 1 = -4.$$

The tangent hyperplane is

$$w + 4 = 7(x-1) - 8(y-2) - 2(z+1),$$

that is

$$w = 7x - 8y - 2z + 3.$$
