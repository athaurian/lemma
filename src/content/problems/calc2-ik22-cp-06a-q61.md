---
id: "calc2-ik22-cp-06a-q61"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 61
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q61.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = 3y^{2} - 2x^{2} + x, \quad (2, -1, -3)$$

## Hint

The tangent plane to $z = f(x,y)$ at $(x_0,y_0,z_0)$ is $z - z_0 = f_x(x_0,y_0)(x-x_0) + f_y(x_0,y_0)(y-y_0)$.

## Solution

First check the point lies on the surface: $3(1) - 8 + 2 = -3$. The partials are

$$f_{x} = -4x + 1, \quad f_{y} = 6y,$$

so at $(2,-1)$: $f_{x} = -7$ and $f_{y} = -6$. The tangent plane is

$$z + 3 = -7(x-2) - 6(y+1),$$

that is

$$z = -7x - 6y + 5.$$
