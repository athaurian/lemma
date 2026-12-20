---
id: "calc2-ik22-cp-06a-q11"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Fungsi Multivariables (Kalkulus 2, 4-7 Mei 2023)"
paper_slug: "calc2-ik22-cp-06a"
question_number: 11
question_label: "1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06a-q11.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06A - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term inferred from the printed date (4-7 Mei 2023)."
---

## Problem

Carilah $\frac{\partial z}{\partial x}$ dan $\frac{\partial z}{\partial y}$

$$x^{2} + 2y^{2} + 3z^{2} = 1$$

## Hint

Differentiate the relation implicitly, remembering that $z$ depends on $x$ and $y$.

## Solution

Differentiate both sides in $x$, treating $y$ as a constant and $z = z(x,y)$:

$$2x + 6z\frac{\partial z}{\partial x} = 0 \Rightarrow \frac{\partial z}{\partial x} = -\frac{x}{3z}.$$

In $y$:

$$4y + 6z\frac{\partial z}{\partial y} = 0 \Rightarrow \frac{\partial z}{\partial y} = -\frac{2y}{3z}.$$

Both are valid where $z \neq 0$.
