---
id: "calc2-ik22-cp-06a-q62"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 62
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q62.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = 3(x-1)^{2} + 2(y+3)^{3} + 7, \quad (2, -2, 12)$$

## Hint

Evaluate the partials at the given $x$ and $y$.

## Solution

Check the point: $3(1)^{2} + 2(1)^{3} + 7 = 12$. The partials are

$$f_{x} = 6(x-1), \quad f_{y} = 6(y+3)^{2},$$

so at $(2,-2)$: $f_{x} = 6$ and $f_{y} = 6$. The tangent plane is

$$z - 12 = 6(x-2) + 6(y+2),$$

that is

$$z = 6x + 6y + 12.$$
