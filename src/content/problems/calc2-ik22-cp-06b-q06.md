---
id: "calc2-ik22-cp-06b-q06"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 6
question_label: "A6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q06.py"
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

$$f(x,y) = xy(1 - x - y)$$

## Hint

Expand to $f = xy - x^{2}y - xy^{2}$, factor each partial derivative, and test the four stationary points with the Hessian.

## Solution

Expanding gives $f = xy - x^{2}y - xy^{2}$, so

$$f_x = y(1 - 2x - y), \qquad f_y = x(1 - x - 2y).$$

From $f_x = 0$: $y = 0$ or $2x + y = 1$. From $f_y = 0$: $x = 0$ or $x + 2y = 1$. The combinations give $(0,0)$, $(0,1)$, $(1,0)$ and, when both linear equations hold, $x = y = \frac{1}{3}$.

The Hessian is

$$H = \begin{pmatrix} -2y & 1 - 2x - 2y \\ 1 - 2x - 2y & -2x \end{pmatrix}.$$

At $(0,0)$, $(0,1)$ and $(1,0)$: $\det H = -1 < 0$, so all three are saddle points.

At $\left(\frac{1}{3}, \frac{1}{3}\right)$: $\det H = \frac{4}{9} - \frac{1}{9} = \frac{1}{3} > 0$ and $f_{xx} = -\frac{2}{3} < 0$, so this is a local maximum with value $f\left(\frac{1}{3}, \frac{1}{3}\right) = \frac{1}{27}$.