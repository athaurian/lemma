---
id: "calc2-ik22-cp-06b-q28"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 28
question_label: "B8"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q28.py"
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

$$f(x,y,z,t) = x + y + z + t; \qquad x^{2} + y^{2} + z^{2} + t^{2} = 1$$

## Hint

All four Lagrange equations have the same form, so all variables are equal at a stationary point. Then use the constraint.

## Solution

Set up

$$L = x + y + z + t - \lambda(x^{2} + y^{2} + z^{2} + t^{2} - 1).$$

The Lagrange equations are

$$1 = 2\lambda x, \qquad 1 = 2\lambda y, \qquad 1 = 2\lambda z, \qquad 1 = 2\lambda t,$$

so $x = y = z = t = \frac{1}{2\lambda}$. The constraint gives

$$4x^{2} = 1,$$

so $x = \pm\frac{1}{2}$, and all four variables share the same sign.

At $\left(\frac{1}{2},\frac{1}{2},\frac{1}{2},\frac{1}{2}\right)$, $f = 2$. At $\left(-\frac{1}{2},-\frac{1}{2},-\frac{1}{2},-\frac{1}{2}\right)$, $f = -2$. These are the maximum and minimum, as Cauchy-Schwarz gives $|f| \le 2\sqrt{x^{2}+y^{2}+z^{2}+t^{2}} = 2$.