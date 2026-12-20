---
id: "calc2-ik22-cp-04b-q10"
course: "calc2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Class Participation Irisan Kerucut (14-16 Maret 2023)"
paper_slug: "calc2-ik22-cp-04b"
question_number: 10
question_label: "A10"
points: null
language: "id"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-ik22-cp-04b-q10.py"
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

10. $25x^{2} - 16y^{2} + 50x - 96y + 281 = 0$

## Hint

The squared terms have opposite signs. Complete both squares and divide so that the right-hand side is $1$.

## Solution

Complete the square in each variable.

$$25\left(x^{2} + 2x\right) - 16\left(y^{2} + 6y\right) = -281$$

$$25\left[\left(x + 1\right)^{2} - 1\right] - 16\left[\left(y + 3\right)^{2} - 9\right] = -281$$

$$25\left(x + 1\right)^{2} - 16\left(y + 3\right)^{2} = -281 + 25 - 144 = -400$$

$$\frac{\left(y + 3\right)^{2}}{25} - \frac{\left(x + 1\right)^{2}}{16} = 1$$

This is a hyperbola with center $\left(-1, -3\right)$ whose transverse axis is along the $y$-direction, with semi-transverse axis $a = 5$ and semi-conjugate axis $b = 4$.
