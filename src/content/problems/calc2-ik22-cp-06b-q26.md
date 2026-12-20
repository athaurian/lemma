---
id: "calc2-ik22-cp-06b-q26"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "CP06B - Fungsi Multivariable (Kalkulus 2, 11-14 Mei 2023)"
paper_slug: "calc2-ik22-cp-06b"
question_number: 26
question_label: "B6"
points: null
language: "id"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-06b-q26.py"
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

$$f(x,y,z) = x^{2}y^{2}z^{2}; \qquad x^{2} + y^{2} + z^{2} = 1$$

## Hint

The function is a square, so it is never negative. For the maximum, apply AM-GM to $x^{2}$, $y^{2}$ and $z^{2}$.

## Solution

Set up

$$L = x^{2}y^{2}z^{2} - \lambda(x^{2} + y^{2} + z^{2} - 1).$$

The Lagrange equations are

$$2xy^{2}z^{2} = 2\lambda x, \qquad 2x^{2}yz^{2} = 2\lambda y, \qquad 2x^{2}y^{2}z = 2\lambda z.$$

If $xyz \ne 0$, dividing by $2x$, $2y$ and $2z$ gives $y^{2}z^{2} = x^{2}z^{2} = x^{2}y^{2} = \lambda$, hence $x^{2} = y^{2} = z^{2} = \frac{1}{3}$ by the constraint. There $f = \frac{1}{27}$.

This is the maximum by AM-GM:

$$x^{2}y^{2}z^{2} \le \left(\frac{x^{2} + y^{2} + z^{2}}{3}\right)^{3} = \frac{1}{27}.$$

The minimum is $0$, attained whenever one coordinate is zero (for example at $(1,0,0)$), since $f$ is a square.