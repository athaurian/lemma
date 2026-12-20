---
id: "calc2-ik22-cp-06a-q13"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 13
question_label: "3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q13.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$

$$x^{2} - y^{2} + z^{2} - 2z = 4$$

## Hint

The $z$ terms combine into $(z-1)^{2}$ after completing the square, which shortens the algebra.

## Solution

Differentiate in $x$:

$$2x + (2z-2)\frac{\partial z}{\partial x} = 0 \Rightarrow \frac{\partial z}{\partial x} = -\frac{x}{z-1}.$$

Differentiate in $y$:

$$-2y + (2z-2)\frac{\partial z}{\partial y} = 0 \Rightarrow \frac{\partial z}{\partial y} = \frac{y}{z-1}.$$

Both are valid where $z \neq 1$.
