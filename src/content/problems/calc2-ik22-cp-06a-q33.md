---
id: "calc2-ik22-cp-06a-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 33
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q33.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient $\nabla f$

$$f(x,y) = \frac{x^{2}y}{x+y}$$

## Hint

Quotient rule in each variable.

## Solution

By the quotient rule in $x$:

$$f_{x} = \frac{2xy(x+y) - x^{2}y}{(x+y)^{2}} = \frac{x^{2}y + 2xy^{2}}{(x+y)^{2}} = \frac{xy(x+2y)}{(x+y)^{2}}.$$

In $y$:

$$f_{y} = \frac{x^{2}(x+y) - x^{2}y}{(x+y)^{2}} = \frac{x^{3}}{(x+y)^{2}}.$$

Thus

$$\nabla f = \left(\frac{xy(x+2y)}{(x+y)^{2}},\, \frac{x^{3}}{(x+y)^{2}}\right).$$
