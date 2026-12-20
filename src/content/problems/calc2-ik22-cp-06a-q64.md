---
id: "calc2-ik22-cp-06a-q64"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 64
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q64.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = xe^{xy}, \quad (2, 0, 2)$$

## Hint

Product rule for $f_{x}$, and $f_{y} = x^{2}e^{xy}$.

## Solution

Check the point: $2e^{0} = 2$. The partials are

$$f_{x} = e^{xy}(1+xy), \quad f_{y} = x^{2}e^{xy},$$

so at $(2,0)$: $f_{x} = 1$ and $f_{y} = 4$. The tangent plane is

$$z - 2 = 1(x-2) + 4(y-0),$$

that is

$$z = x + 4y.$$
