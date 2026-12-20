---
id: "calc2-ik22-cp-06a-q07"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 7
question_label: "7"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q07.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah domain dan sketsakan fungsi berikut

$$f(x,y) = \sqrt{1-x^{2}} - \sqrt{1-y^{2}}$$

## Hint

Both square roots must be real at the same time.

## Solution

Both radicands must be non-negative:

$$1-x^{2} \ge 0 \iff -1 \le x \le 1, \qquad 1-y^{2} \ge 0 \iff -1 \le y \le 1.$$

The domain is the closed square $[-1,1]\times[-1,1]$.

![Domain of f(x,y)=sqrt(1-x^2)-sqrt(1-y^2): the square [-1,1]x[-1,1]](/diagrams/calc2-ik22-cp-06a-q07-fig1.svg)
