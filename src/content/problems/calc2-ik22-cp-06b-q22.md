---
id: "calc2-ik22-cp-06b-q22"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 22
question_label: "B2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q22.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Gunakan metode Lagrange multipliers untuk mencari nilai maksimum dan minimum dari fungsi yang diberikan dengan memenuhi batasan yang diberikan.

$$f(x,y) = 3x + y; \qquad x^{2} + y^{2} = 10$$

## Hint

The Lagrange equations are linear in $x$ and $y$. Divide them to relate $x$ and $y$, then substitute into the circle.

## Solution

Set up

$$L = 3x + y - \lambda(x^{2} + y^{2} - 10).$$

The Lagrange equations are

$$3 = 2\lambda x, \qquad 1 = 2\lambda y, \qquad x^{2} + y^{2} = 10.$$

The first two give $x = 3y$. Substituting into the constraint,

$$9y^{2} + y^{2} = 10y^{2} = 10,$$

so $y = \pm 1$, giving the points $(3,1)$ and $(-3,-1)$.

At $(3,1)$, $f = 10$. At $(-3,-1)$, $f = -10$. Hence the maximum is $10$ and the minimum is $-10$.