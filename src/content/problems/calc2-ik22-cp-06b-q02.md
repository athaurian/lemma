---
id: "calc2-ik22-cp-06b-q02"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q02.py"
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

$$f(x,y) = xy - 2x - 2y - x^{2} - y^{2}$$

## Hint

Set both partial derivatives to zero, solve the resulting linear system, then classify the point with the Hessian test.

## Solution

Compute the partial derivatives:

$$f_x = y - 2 - 2x, \qquad f_y = x - 2 - 2y.$$

Setting them to zero gives $y - 2x = 2$ and $x - 2y = 2$. Subtracting the two equations gives $3(y - x) = 0$, so $x = y$. Substituting back, $x - 2x = 2$, hence $x = y = -2$. This is the only stationary point.

The Hessian is

$$H = \begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}, \qquad \det H = 4 - 1 = 3 > 0,$$

and $f_{xx} = -2 < 0$, so $(-2,-2)$ is a local maximum. Its value is $f(-2,-2) = 4$. There are no saddle points.