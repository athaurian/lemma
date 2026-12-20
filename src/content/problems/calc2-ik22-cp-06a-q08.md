---
id: "calc2-ik22-cp-06a-q08"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q08.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah domain dan sketsakan fungsi berikut

$$f(x,y) = \sqrt{y} + \sqrt{25-x^{2}-y^{2}}$$

## Hint

Both radicands must be non-negative: $y \ge 0$ and a disk condition.

## Solution

The first root requires $y \ge 0$. The second requires

$$25-x^{2}-y^{2} \ge 0 \iff x^{2}+y^{2} \le 25.$$

The domain is the part of the closed disk of radius $5$ centered at the origin that lies in the upper half-plane, boundary included.

![Domain of f(x,y)=sqrt(y)+sqrt(25-x^2-y^2): upper half of the disk of radius 5](/diagrams/calc2-ik22-cp-06a-q08-fig1.svg)
