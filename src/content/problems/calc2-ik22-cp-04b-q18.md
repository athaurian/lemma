---
id: "calc2-ik22-cp-04b-q18"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 18
question_label: "A18"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q18.py"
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

18. $25x^{2} - 9y^{2} + 200x + 18y + 166 = 0$

## Hint

The squared terms have opposite signs. Complete both squares and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$25\left(x^{2} + 8x\right) - 9\left(y^{2} - 2y\right) = -166$$

$$25\left[\left(x + 4\right)^{2} - 16\right] - 9\left[\left(y - 1\right)^{2} - 1\right] = -166$$

$$25\left(x + 4\right)^{2} - 9\left(y - 1\right)^{2} = -166 + 400 - 9 = 225$$

$$\frac{\left(x + 4\right)^{2}}{9} - \frac{\left(y - 1\right)^{2}}{25} = 1$$

This is a hyperbola with center $\left(-4, 1\right)$ whose transverse axis is along the $x$-direction, with semi-transverse axis $a = 3$ and semi-conjugate axis $b = 5$.
