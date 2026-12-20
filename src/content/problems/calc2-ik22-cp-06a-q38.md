---
id: "calc2-ik22-cp-06a-q38"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 38
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q38.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient vector persamaan berikut di titik $p$ kemudian carilah persamaan tangent plane di titik $p$

$$f(x,y) = \frac{x^{2}}{y}$$

$$p = (2, -1)$$

## Hint

Quotient rule for the gradient, then evaluate at $p$.

## Solution

The gradient is

$$\nabla f = \left(\frac{2x}{y},\, -\frac{x^{2}}{y^{2}}\right).$$

At $p = (2,-1)$:

$$\nabla f(2,-1) = (-4,\, -4).$$

The function value is $f(2,-1) = -4$. The tangent plane is

$$z + 4 = -4(x-2) - 4(y+1),$$

that is

$$z = -4x - 4y.$$
