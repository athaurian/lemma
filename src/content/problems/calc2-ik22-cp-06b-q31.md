---
id: "calc2-ik22-cp-06b-q31"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 31
question_label: "B11"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q31.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 2)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Cari nilai ekstrim dari fungsi yang diberikan dengan memenuhi kedua batasan.

$$f(x,y,z) = 3x - y - 3z; \qquad x + y - z = 0; \qquad x^{2} + 2z^{2} = 1$$

## Hint

Use two multipliers. The gradient equations are linear, so solve for $x$ and $z$ in terms of $\mu$ and then impose the quadratic constraint.

## Solution

Set up

$$L = 3x - y - 3z - \lambda(x + y - z) - \mu(x^{2} + 2z^{2} - 1).$$

The Lagrange equations are

$$3 = \lambda + 2\mu x, \qquad -1 = \lambda, \qquad -3 = -\lambda + 4\mu z, \qquad x + y - z = 0, \qquad x^{2} + 2z^{2} = 1.$$

With $\lambda = -1$: $2\mu x = 4$ and $4\mu z = -4$, so $x = \frac{2}{\mu}$ and $z = -\frac{1}{\mu}$, hence $x = -2z$.

Then $x^{2} + 2z^{2} = 6z^{2} = 1$, so $z = \pm\frac{1}{\sqrt{6}}$ and $x = \mp\frac{2}{\sqrt{6}}$. The first constraint gives $y = z - x = 3z$.

Finally

$$f = 3x - y - 3z = 3(-2z) - 3z - 3z = -12z.$$

Hence the maximum is $2\sqrt{6}$ at $\left(\frac{\sqrt{6}}{3}, -\frac{\sqrt{6}}{2}, -\frac{\sqrt{6}}{6}\right)$ and the minimum is $-2\sqrt{6}$ at the opposite point.