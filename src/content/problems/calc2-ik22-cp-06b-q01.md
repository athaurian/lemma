---
id: "calc2-ik22-cp-06b-q01"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 1
question_label: "A1"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q01.py"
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

$$f(x,y) = x^{2} + xy + y^{2} + y$$

## Hint

Find the stationary points where both partial derivatives vanish, then classify each one with the second-derivative (Hessian) test.

## Solution

Compute the partial derivatives:

$$f_x = 2x + y, \qquad f_y = x + 2y + 1.$$

Setting both to zero gives $y = -2x$ and $x + 2(-2x) + 1 = 0$, hence $x = \frac{1}{3}$ and $y = -\frac{2}{3}$. This is the only stationary point.

The Hessian is

$$H = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad \det H = 4 - 1 = 3 > 0,$$

and $f_{xx} = 2 > 0$, so $\left(\frac{1}{3}, -\frac{2}{3}\right)$ is a local minimum. Its value is

$$f\left(\frac{1}{3}, -\frac{2}{3}\right) = \frac{1}{9} - \frac{2}{9} + \frac{4}{9} - \frac{2}{3} = -\frac{1}{3}.$$

There are no saddle points.