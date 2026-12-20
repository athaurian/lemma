---
id: "calc2-ik22-cp-06a-q66"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 66
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q66.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = \ln(x-2y), \quad (3, 1, 0)$$

## Hint

$f_{x} = \frac{1}{x-2y}$ and $f_{y} = -\frac{2}{x-2y}$.

## Solution

Check the point: $\ln(3-2) = 0$. The partials are

$$f_{x} = \frac{1}{x-2y}, \quad f_{y} = -\frac{2}{x-2y},$$

so at $(3,1)$: $f_{x} = 1$ and $f_{y} = -2$. The tangent plane is

$$z - 0 = 1(x-3) - 2(y-1),$$

that is

$$z = x - 2y - 1.$$
