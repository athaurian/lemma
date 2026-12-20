---
id: "calc2-ik22-cp-04b-q09"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 9
question_label: "A9"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Kalkulus 2/Class Participation/CP04B - Irisan Kerucut.pdf (p. 1)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Academic year and term inferred from the printed date (14-16 Maret 2023) as 2022/2023 Even."
---

## Problem

Tentukan bentuk dari irisan kerucut berikut menggunakan operasi completing square dan tulislah persamaannya dalam bentuk standar.

9. $4x^{2} + 9y^{2} + 24x - 36y + 36 = 0$

## Hint

Both squared terms have the same sign. Complete the square in each variable and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$4\left(x^{2} + 6x\right) + 9\left(y^{2} - 4y\right) = -36$$

$$4\left[\left(x + 3\right)^{2} - 9\right] + 9\left[\left(y - 2\right)^{2} - 4\right] = -36$$

$$4\left(x + 3\right)^{2} + 9\left(y - 2\right)^{2} = -36 + 36 + 36 = 36$$

$$\frac{\left(x + 3\right)^{2}}{9} + \frac{\left(y - 2\right)^{2}}{4} = 1$$

This is an ellipse with center $\left(-3, 2\right)$, semi-major axis $3$ along the $x$-direction and semi-minor axis $2$ along the $y$-direction.
