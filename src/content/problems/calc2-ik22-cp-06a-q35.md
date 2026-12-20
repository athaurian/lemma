---
id: "calc2-ik22-cp-06a-q35"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 35
question_label: "5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q35.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 3)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
  - "The source prints the exponent as x-z although f is declared in x and y. The gradient below treats z as a constant parameter."
---

## Problem

Carilah gradient $\nabla f$

$$f(x,y) = x^{2}ye^{x-z}$$

## Hint

The printed exponent is $x-z$. Treat $z$ as a constant parameter and differentiate in $x$ and $y$.

## Solution

The printed exponent is $x-z$, so treat $z$ as a constant parameter. In $x$, product rule plus chain rule:

$$f_{x} = 2xye^{x-z} + x^{2}ye^{x-z} = xy(2+x)e^{x-z}.$$

In $y$:

$$f_{y} = x^{2}e^{x-z}.$$

Thus

$$\nabla f = \left(xy(2+x)e^{x-z},\, x^{2}e^{x-z}\right).$$
