---
id: "calc2-ik22-cp-06b-q04"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q04.py"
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

$$f(x,y) = xe^{-2x^{2}-2y^{2}}$$

## Hint

The exponential factor is never zero, so only the polynomial factors can vanish. Apply the product rule and evaluate the Hessian at each stationary point.

## Solution

By the product rule,

$$f_x = e^{-2x^{2}-2y^{2}}(1 - 4x^{2}), \qquad f_y = e^{-2x^{2}-2y^{2}}(-4xy).$$

Since the exponential factor is never zero, $f_x = 0$ gives $x = \pm \frac{1}{2}$, and then $f_y = 0$ gives $y = 0$. The stationary points are $\left(\frac{1}{2}, 0\right)$ and $\left(-\frac{1}{2}, 0\right)$.

The second derivatives are

$$f_{xx} = e^{-2x^{2}-2y^{2}}(16x^{3} - 12x), \qquad f_{yy} = e^{-2x^{2}-2y^{2}}(16xy^{2} - 4x), \qquad f_{xy} = e^{-2x^{2}-2y^{2}}(-4y)(1 - 4x^{2}).$$

At $\left(\frac{1}{2}, 0\right)$: $f_{xx} = -4e^{-1/2}$, $f_{yy} = -2e^{-1/2}$ and $f_{xy} = 0$, so $D = 8e^{-1} > 0$ with $f_{xx} < 0$. This is a local maximum with value $\frac{1}{2\sqrt{e}}$.

At $\left(-\frac{1}{2}, 0\right)$: $f_{xx} = 4e^{-1/2}$, $f_{yy} = 2e^{-1/2}$ and $f_{xy} = 0$, so $D = 8e^{-1} > 0$ with $f_{xx} > 0$. This is a local minimum with value $-\frac{1}{2\sqrt{e}}$.

There are no saddle points.