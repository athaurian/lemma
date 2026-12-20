---
id: "calc2-ik22-cp-04b-q12"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 12
question_label: "A12"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q12.py"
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

12. $x^{2} + 16y^{2} - 10x + 96y + 153 = 0$

## Hint

Both squared terms have the same sign. Complete the square in each variable and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$\left(x^{2} - 10x\right) + 16\left(y^{2} + 6y\right) = -153$$

$$\left[\left(x - 5\right)^{2} - 25\right] + 16\left[\left(y + 3\right)^{2} - 9\right] = -153$$

$$\left(x - 5\right)^{2} + 16\left(y + 3\right)^{2} = -153 + 25 + 144 = 16$$

$$\frac{\left(x - 5\right)^{2}}{16} + \left(y + 3\right)^{2} = 1$$

This is an ellipse with center $\left(5, -3\right)$, semi-major axis $4$ along the $x$-direction and semi-minor axis $1$ along the $y$-direction.
