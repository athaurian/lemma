---
id: "calc2-ik22-cp-06b-q23"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 23
question_label: "B3"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q23.py"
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

$$f(x,y) = y^{2} - x^{2}; \qquad \frac{1}{4}x^{2} + y^{2} = 1$$

## Hint

Solve the Lagrange system by splitting into the cases $x \ne 0$ and $y \ne 0$, since each equation factors.

## Solution

Set up

$$L = y^{2} - x^{2} - \lambda\left(\frac{1}{4}x^{2} + y^{2} - 1\right).$$

The Lagrange equations are

$$-2x = \frac{\lambda x}{2}, \qquad 2y = 2\lambda y, \qquad \frac{1}{4}x^{2} + y^{2} = 1.$$

If $x \ne 0$, the first equation gives $\lambda = -4$, and then $2y = -8y$ gives $y = 0$. The constraint then gives $x = \pm 2$, with $f = -4$.

If $y \ne 0$, the second equation gives $\lambda = 1$, and then $-2x = \frac{x}{2}$ gives $x = 0$. The constraint then gives $y = \pm 1$, with $f = 1$.

Hence the maximum is $1$ at $(0,\pm 1)$ and the minimum is $-4$ at $(\pm 2, 0)$.