---
id: "calc2-ik22-cp-06b-q25"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 25
question_label: "B5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q25.py"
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

$$f(x,y,z) = 2x + 2y + z; \qquad x^{2} + y^{2} + z^{2} = 9$$

## Hint

The Lagrange equations are linear. Express $x$, $y$ and $z$ in terms of $\lambda$, then impose the sphere constraint.

## Solution

Set up

$$L = 2x + 2y + z - \lambda(x^{2} + y^{2} + z^{2} - 9).$$

The Lagrange equations are

$$2 = 2\lambda x, \qquad 2 = 2\lambda y, \qquad 1 = 2\lambda z,$$

so $x = y = \frac{1}{\lambda}$ and $z = \frac{1}{2\lambda}$, which means $x = y = 2z$.

Substituting into the constraint,

$$4z^{2} + 4z^{2} + z^{2} = 9z^{2} = 9,$$

so $z = \pm 1$. At $(2,2,1)$, $f = 9$. At $(-2,-2,-1)$, $f = -9$. Hence the maximum is $9$ and the minimum is $-9$.