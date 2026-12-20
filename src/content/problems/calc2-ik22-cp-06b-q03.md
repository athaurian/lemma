---
id: "calc2-ik22-cp-06b-q03"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 3
question_label: "A3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q03.py"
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

$$f(x,y) = (x - y)(1 - xy)$$

## Hint

Expand the product, add the two first-order conditions to factor the system, then classify each stationary point with the Hessian.

## Solution

Expand the function:

$$f(x,y) = x - y - x^{2}y + xy^{2}.$$

Then

$$f_x = 1 - 2xy + y^{2}, \qquad f_y = -1 - x^{2} + 2xy.$$

Adding both equations gives $y^{2} - x^{2} = 0$, so $y = x$ or $y = -x$.

For $y = x$: $1 - x^{2} = 0$, so $x = \pm 1$, giving $(1,1)$ and $(-1,-1)$.
For $y = -x$: $1 + 3x^{2} = 0$, which has no real solution.

The Hessian is

$$H = \begin{pmatrix} -2y & 2(y - x) \\ 2(y - x) & 2x \end{pmatrix}.$$

At both $(1,1)$ and $(-1,-1)$, $\det H = -4 < 0$, so both points are saddle points. The function has no local maximum or local minimum.