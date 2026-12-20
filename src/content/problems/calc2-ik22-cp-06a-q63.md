---
id: "calc2-ik22-cp-06a-q63"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 63
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q63.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah persamaan dari bidang tangen pada permukaan yang diberikan pada titik yang ditentukan.

$$z = \sqrt{xy}, \quad (1, 1, 1)$$

## Hint

Write $z = (xy)^{1/2}$ and differentiate.

## Solution

Check the point: $\sqrt{1\cdot 1} = 1$. The partials are

$$f_{x} = \frac{y}{2\sqrt{xy}}, \quad f_{y} = \frac{x}{2\sqrt{xy}},$$

so at $(1,1)$: $f_{x} = \frac{1}{2}$ and $f_{y} = \frac{1}{2}$. The tangent plane is

$$z - 1 = \frac{1}{2}(x-1) + \frac{1}{2}(y-1),$$

that is

$$z = \frac{x+y}{2}.$$
