---
id: "calc2-ik22-cp-06b-q33"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 33
question_label: "B13"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q33.py"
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

$$f(x,y,z) = x^{2} + y^{2} + z^{2}; \qquad x - y = 1; \qquad y^{2} - z^{2} = 1$$

## Hint

The equation for $z$ factors as $2z(1+\mu) = 0$, so split into the cases $z = 0$ and $\mu = -1$.

## Solution

Set up

$$L = x^{2} + y^{2} + z^{2} - \lambda(x - y - 1) - \mu(y^{2} - z^{2} - 1).$$

The Lagrange equations are

$$2x = \lambda, \qquad 2y = -\lambda + 2\mu y, \qquad 2z = -2\mu z, \qquad x - y = 1, \qquad y^{2} - z^{2} = 1.$$

The third equation gives $z = 0$ or $\mu = -1$.

If $z = 0$: $y^{2} = 1$, so $y = \pm 1$ and $x = y + 1$. This gives $(2,1,0)$ with $f = 5$ and $(0,-1,0)$ with $f = 1$.

If $\mu = -1$: $2y = -\lambda - 2y$, so $4y = -\lambda = -2x$ and $x = -2y$. Together with $x - y = 1$, this gives $y = -\frac{1}{3}$ and $x = \frac{2}{3}$. Then $y^{2} - z^{2} = 1$ forces $z^{2} = -\frac{8}{9}$, which is impossible.

Hence the maximum is $5$ at $(2,1,0)$ and the minimum is $1$ at $(0,-1,0)$.