---
id: "calc2-ik22-cp-06a-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah domain dan sketsakan fungsi berikut

$$f(x,y) = \sqrt{x^{2}-y^{2}}$$

## Hint

Factor the radicand and require it to be non-negative.

## Solution

The radicand must be non-negative:

$$x^{2}-y^{2} = (x-y)(x+y) \ge 0 \iff |y| \le |x|.$$

The domain consists of the two wedges between the lines $y = x$ and $y = -x$ where $|x| \ge |y|$, boundaries included.

![Domain of f(x,y)=sqrt(x^2-y^2): the region |y| <= |x|](/diagrams/calc2-ik22-cp-06a-q06-fig1.svg)
