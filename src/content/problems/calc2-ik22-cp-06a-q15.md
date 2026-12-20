---
id: "calc2-ik22-cp-06a-q15"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 15
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah semua turunan parsial kedua dari fungsi berikut.

$$f(x,y) = x^{3}y^{5} + 2x^{4}y$$

## Hint

Take the first partials, then differentiate each of them once more.

## Solution

First partials:

$$f_{x} = 3x^{2}y^{5} + 8x^{3}y, \qquad f_{y} = 5x^{3}y^{4} + 2x^{4}.$$

Second partials:

$$f_{xx} = 6xy^{5} + 24x^{2}y,$$

$$f_{xy} = 15x^{2}y^{4} + 8x^{3} = f_{yx},$$

$$f_{yy} = 20x^{3}y^{3}.$$
