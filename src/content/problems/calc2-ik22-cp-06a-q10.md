---
id: "calc2-ik22-cp-06a-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 10
question_label: "10"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q10.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: true
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah domain dan sketsakan fungsi berikut

$$f(x,y) = \arcsin(x^{2}+y-2)$$

## Hint

The arcsine accepts arguments in $[-1,1]$ only.

## Solution

The arcsine is defined exactly for arguments in $[-1,1]$:

$$-1 \le x^{2}+y-2 \le 1 \iff 1-x^{2} \le y \le 3-x^{2}.$$

The domain is the closed strip between the parabolas $y = 1-x^{2}$ and $y = 3-x^{2}$.

![Domain of f(x,y)=arcsin(x^2+y-2): the strip 1-x^2 <= y <= 3-x^2](/diagrams/calc2-ik22-cp-06a-q10-fig1.svg)
