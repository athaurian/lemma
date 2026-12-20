---
id: "calc2-ik22-cp-06b-q05"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 5
question_label: "A5"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q05.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP06B - Fungsi Multivariable.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Bagian A and Bagian B both restart numbering at 1. Ids run q01-q40 in reading order and question_label prefixes the printed number with its section letter."
  - "Academic year and term inferred from the printed date (11-14 Mei 2023) as 2022/2023 Even."
---

## Problem

Carilah nilai maksimum lokal, minimum lokal, dan saddle point dari fungsi berikut.

$$f(x,y) = y^{3} + 3x^{2}y - 6x^{2} - 6y^{2} + 2$$

## Hint

Factor the gradient into $6x(y-2)$ and $3(y^{2}+x^{2}-4y)$, split the stationary conditions into cases, then test all four points with the Hessian.

## Solution

Compute the partial derivatives:

$$f_x = 6x(y - 2), \qquad f_y = 3(y^{2} + x^{2} - 4y).$$

From $f_x = 0$, either $x = 0$ or $y = 2$.

If $x = 0$, then $y(y - 4) = 0$, giving $(0,0)$ and $(0,4)$.
If $y = 2$, then $4 + x^{2} - 8 = 0$, giving $x = \pm 2$, so $(2,2)$ and $(-2,2)$.

The Hessian is

$$H = \begin{pmatrix} 6y - 12 & 6x \\ 6x & 6y - 12 \end{pmatrix}.$$

At $(0,0)$: $\det H = 144 > 0$ and $f_{xx} = -12 < 0$, so $f(0,0) = 2$ is a local maximum.
At $(0,4)$: $\det H = 144 > 0$ and $f_{xx} = 12 > 0$, so $f(0,4) = -30$ is a local minimum.
At $(\pm 2,2)$: $\det H = -144 < 0$, so both are saddle points, with $f(\pm 2,2) = -14$.