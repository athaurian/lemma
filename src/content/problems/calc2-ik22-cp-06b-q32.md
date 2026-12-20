---
id: "calc2-ik22-cp-06b-q32"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 32
question_label: "B12"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q32.py"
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

$$f(x,y,z) = yz + xy; \qquad xy = 1; \qquad y^{2} + z^{2} = 1$$

## Hint

Because $xy = 1$, the variable $y$ cannot vanish, which forces the multiplier of the first constraint to be $1$. Then compare the remaining equations.

## Solution

Set up

$$L = yz + xy - \lambda(xy - 1) - \mu(y^{2} + z^{2} - 1).$$

The Lagrange equations are

$$y = \lambda y, \qquad z + x = \lambda x + 2\mu y, \qquad y = 2\mu z, \qquad xy = 1, \qquad y^{2} + z^{2} = 1.$$

Since $xy = 1$, $y \ne 0$, so the first equation gives $\lambda = 1$. Then the second becomes $z = 2\mu y$. Together with $y = 2\mu z$,

$$yz = 4\mu^{2} yz.$$

If $yz \ne 0$, then $\mu = \pm\frac{1}{2}$, and therefore $z = \pm y$. The constraint $y^{2} + z^{2} = 1$ gives $y = \pm\frac{1}{\sqrt{2}}$, then $x = \frac{1}{y} = \pm\sqrt{2}$.

Since $f = yz + 1$, the maximum is $\frac{3}{2}$ when $z$ has the same sign as $y$, and the minimum is $\frac{1}{2}$ when $z$ has the opposite sign. If $z = 0$, then $y = \pm 1$, $x = y$ and $f = 1$, which lies between those values.