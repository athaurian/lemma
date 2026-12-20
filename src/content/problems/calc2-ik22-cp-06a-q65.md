---
id: "calc2-ik22-cp-06a-q65"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 65
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q65.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = x\sin(x+y), \quad (-1, 1, 0)$$

## Hint

Both partials use the product rule.

## Solution

Check the point: $-1\sin(0) = 0$. The partials are

$$f_{x} = \sin(x+y) + x\cos(x+y), \quad f_{y} = x\cos(x+y),$$

so at $(-1,1)$: $f_{x} = 0 - 1 = -1$ and $f_{y} = -1$. The tangent plane is

$$z - 0 = -1(x+1) - 1(y-1),$$

that is

$$z = -x - y.$$
