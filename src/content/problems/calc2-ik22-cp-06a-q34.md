---
id: "calc2-ik22-cp-06a-q34"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 34
question_label: "4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q34.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient $\nabla f$

$$f(x,y) = \sin^{3}(x^{2}y)$$

## Hint

Chain rule: the outer power $3$ multiplies a squared sine times a cosine.

## Solution

Write $f = \left(\sin(x^{2}y)\right)^{3}$. By the chain rule,

$$f_{x} = 3\sin^{2}(x^{2}y)\cos(x^{2}y)\cdot 2xy = 6xy\sin^{2}(x^{2}y)\cos(x^{2}y),$$

$$f_{y} = 3\sin^{2}(x^{2}y)\cos(x^{2}y)\cdot x^{2} = 3x^{2}\sin^{2}(x^{2}y)\cos(x^{2}y).$$

Thus

$$\nabla f = 3\sin^{2}(x^{2}y)\cos(x^{2}y)\,\left(2xy,\, x^{2}\right).$$
