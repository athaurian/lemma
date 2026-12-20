---
id: "calc2-ik22-cp-06a-q32"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 32
question_label: "2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q32.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah gradient $\nabla f$

$$f(x,y) = x^{2}y\cos y$$

## Hint

For $f_{y}$ use the product rule on $y\cos y$.

## Solution

In $x$ the factor $y\cos y$ is constant:

$$f_{x} = 2xy\cos y.$$

In $y$ apply the product rule to $y\cos y$:

$$f_{y} = x^{2}(\cos y - y\sin y).$$

Thus

$$\nabla f = \left(2xy\cos y,\, x^{2}(\cos y - y\sin y)\right).$$
